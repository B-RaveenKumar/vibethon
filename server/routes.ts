import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTripSchema, type Trip } from "@shared/schema";
import { generateItinerary } from "./ai/itinerary-generator";

export async function registerRoutes(app: Express): Promise<Server> {
  // Generate itinerary endpoint
  app.post("/api/trips/generate", async (req, res) => {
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

  // Create trip endpoint
  app.post("/api/trips", async (req, res) => {
    try {
      const validatedData = insertTripSchema.parse(req.body);
      
      // For now, use a mock user ID since we haven't implemented auth yet
      // TODO: Replace with actual user ID from session after implementing Replit Auth
      const userId = "mock-user-id";
      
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

  // Get all trips for current user
  app.get("/api/trips", async (req, res) => {
    try {
      // TODO: Get user ID from session after implementing Replit Auth
      const userId = "mock-user-id";
      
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

  // Get single trip
  app.get("/api/trips/:id", async (req, res) => {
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

  // Update trip
  app.patch("/api/trips/:id", async (req, res) => {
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

  // Delete trip
  app.delete("/api/trips/:id", async (req, res) => {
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
