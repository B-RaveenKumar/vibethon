import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTripSchema, type Trip } from "@shared/schema";
import { generateItinerary } from "./ai/itinerary-generator";
import { setupAuth, isAuthenticated } from "./replitAuth";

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
  app.get("/api/trips/:id", isAuthenticated, async (req, res) => {
    try {
      const trip = await storage.getTrip(req.params.id);
      
      if (!trip) {
        return res.status(404).json({ error: "Trip not found" });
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
  app.patch("/api/trips/:id", isAuthenticated, async (req, res) => {
    try {
      const trip = await storage.updateTrip(req.params.id, req.body);
      
      if (!trip) {
        return res.status(404).json({ error: "Trip not found" });
      }

      res.json(trip);
    } catch (error) {
      console.error("Error updating trip:", error);
      res.status(500).json({ 
        error: "Failed to update trip",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Delete trip (requires auth)
  app.delete("/api/trips/:id", isAuthenticated, async (req, res) => {
    try {
      const success = await storage.deleteTrip(req.params.id);
      
      if (!success) {
        return res.status(404).json({ error: "Trip not found" });
      }

      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting trip:", error);
      res.status(500).json({ 
        error: "Failed to delete trip",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
