import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTripSchema, type Trip } from "@shared/schema";
import { generateItinerary } from "./ai/itinerary-generator";
import { setupAuth, isAuthenticated } from "./replitAuth";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-10-29.clover",
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup Replit Auth
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Generate itinerary endpoint (requires auth)
  app.post("/api/trips/generate", isAuthenticated, async (req, res) => {
    try {
      const { destination, startDate, endDate, budget, travelers, preferences, additionalNotes } = req.body;

      // Validate required fields
      if (!destination || !startDate || !endDate || !budget) {
        return res.status(400).json({ 
          error: "Missing required fields: destination, startDate, endDate, budget" 
        });
      }

      // Generate itinerary using AI
      const itinerary = await generateItinerary({
        destination,
        startDate,
        endDate,
        budget: parseInt(budget),
        travelers: parseInt(travelers) || 1,
        preferences: preferences || [],
        additionalNotes,
      });

      res.json(itinerary);
    } catch (error) {
      console.error("Error generating itinerary:", error);
      res.status(500).json({ 
        error: "Failed to generate itinerary",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Create trip endpoint (requires auth)
  app.post("/api/trips", isAuthenticated, async (req: any, res) => {
    try {
      const validatedData = insertTripSchema.parse(req.body);
      const userId = req.user.claims.sub;
      
      const trip = await storage.createTrip({
        ...validatedData,
        userId,
      });

      res.json(trip);
    } catch (error) {
      console.error("Error creating trip:", error);
      res.status(400).json({ 
        error: "Failed to create trip",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get all trips for current user (requires auth)
  app.get("/api/trips", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const trips = await storage.getTripsByUserId(userId);
      res.json(trips);
    } catch (error) {
      console.error("Error fetching trips:", error);
      res.status(500).json({ 
        error: "Failed to fetch trips",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get single trip (requires auth)
  app.get("/api/trips/:id", isAuthenticated, async (req: any, res) => {
    try {
      const trip = await storage.getTrip(req.params.id);
      
      if (!trip) {
        return res.status(404).json({ error: "Trip not found" });
      }

      const userId = req.user.claims.sub;
      if (trip.userId !== userId) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      res.json(trip);
    } catch (error) {
      console.error("Error fetching trip:", error);
      res.status(500).json({ 
        error: "Failed to fetch trip",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Update trip (requires auth)
  app.patch("/api/trips/:id", isAuthenticated, async (req: any, res) => {
    try {
      const trip = await storage.getTrip(req.params.id);
      
      if (!trip) {
        return res.status(404).json({ error: "Trip not found" });
      }

      const userId = req.user.claims.sub;
      if (trip.userId !== userId) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      const updatedTrip = await storage.updateTrip(req.params.id, req.body);
      res.json(updatedTrip);
    } catch (error) {
      console.error("Error updating trip:", error);
      res.status(500).json({ 
        error: "Failed to update trip",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Delete trip (requires auth)
  app.delete("/api/trips/:id", isAuthenticated, async (req: any, res) => {
    try {
      const trip = await storage.getTrip(req.params.id);
      
      if (!trip) {
        return res.status(404).json({ error: "Trip not found" });
      }

      const userId = req.user.claims.sub;
      if (trip.userId !== userId) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      const success = await storage.deleteTrip(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting trip:", error);
      res.status(500).json({ 
        error: "Failed to delete trip",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Stripe: Create payment intent for trip booking
  app.post("/api/create-payment-intent", isAuthenticated, async (req: any, res) => {
    try {
      const { tripId } = req.body;
      
      const trip = await storage.getTrip(tripId);
      if (!trip) {
        return res.status(404).json({ error: "Trip not found" });
      }

      const userId = req.user.claims.sub;
      if (trip.userId !== userId) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      const amount = trip.totalCost || trip.budget;
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100),
        currency: "usd",
        metadata: {
          tripId: trip.id,
          userId: trip.userId,
        },
      });

      await storage.updateTrip(tripId, {
        stripePaymentIntentId: paymentIntent.id,
      });

      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      console.error("Error creating payment intent:", error);
      res.status(500).json({ 
        error: "Error creating payment intent",
        details: error.message 
      });
    }
  });

  // Stripe: Confirm booking after successful payment
  app.post("/api/confirm-booking", isAuthenticated, async (req: any, res) => {
    try {
      const { tripId } = req.body;
      
      const trip = await storage.getTrip(tripId);
      if (!trip) {
        return res.status(404).json({ error: "Trip not found" });
      }

      const userId = req.user.claims.sub;
      if (trip.userId !== userId) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      if (!trip.stripePaymentIntentId) {
        return res.status(400).json({ error: "No payment intent found" });
      }

      const paymentIntent = await stripe.paymentIntents.retrieve(trip.stripePaymentIntentId);
      
      if (paymentIntent.status === "succeeded") {
        const bookingRef = `BK-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        
        const updatedTrip = await storage.updateTrip(tripId, {
          status: "booked",
          paymentStatus: "paid",
          bookingReference: bookingRef,
        });

        res.json({ 
          success: true, 
          trip: updatedTrip,
          bookingReference: bookingRef 
        });
      } else {
        res.status(400).json({ 
          error: "Payment not completed",
          status: paymentIntent.status 
        });
      }
    } catch (error: any) {
      console.error("Error confirming booking:", error);
      res.status(500).json({ 
        error: "Error confirming booking",
        details: error.message 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
