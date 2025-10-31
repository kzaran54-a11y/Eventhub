import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertEventSchema, insertTicketTypeSchema, insertBookingSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Event routes
  app.get("/api/events", async (req, res) => {
    try {
      const { category, search } = req.query;
      
      let events;
      if (search && typeof search === "string") {
        events = await storage.searchEvents(search);
      } else if (category && typeof category === "string") {
        events = await storage.getEventsByCategory(category);
      } else {
        events = await storage.getAllEvents();
      }
      
      res.json(events);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch events" });
    }
  });

  app.get("/api/events/:id", async (req, res) => {
    try {
      const event = await storage.getEvent(req.params.id);
      if (!event) {
        return res.status(404).json({ error: "Event not found" });
      }
      res.json(event);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch event" });
    }
  });

  app.post("/api/events", async (req, res) => {
    try {
      const validatedData = insertEventSchema.parse(req.body);
      const event = await storage.createEvent(validatedData);
      res.status(201).json(event);
    } catch (error) {
      res.status(400).json({ error: "Invalid event data" });
    }
  });

  app.put("/api/events/:id", async (req, res) => {
    try {
      const event = await storage.updateEvent(req.params.id, req.body);
      if (!event) {
        return res.status(404).json({ error: "Event not found" });
      }
      res.json(event);
    } catch (error) {
      res.status(400).json({ error: "Failed to update event" });
    }
  });

  app.delete("/api/events/:id", async (req, res) => {
    try {
      const success = await storage.deleteEvent(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Event not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete event" });
    }
  });

  // Ticket Type routes
  app.get("/api/events/:eventId/tickets", async (req, res) => {
    try {
      const tickets = await storage.getTicketTypesByEvent(req.params.eventId);
      res.json(tickets);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch tickets" });
    }
  });

  app.post("/api/events/:eventId/tickets", async (req, res) => {
    try {
      const validatedData = insertTicketTypeSchema.parse({
        ...req.body,
        eventId: req.params.eventId
      });
      const ticket = await storage.createTicketType(validatedData);
      res.status(201).json(ticket);
    } catch (error) {
      res.status(400).json({ error: "Invalid ticket data" });
    }
  });

  app.put("/api/tickets/:id", async (req, res) => {
    try {
      const ticket = await storage.updateTicketType(req.params.id, req.body);
      if (!ticket) {
        return res.status(404).json({ error: "Ticket type not found" });
      }
      res.json(ticket);
    } catch (error) {
      res.status(400).json({ error: "Failed to update ticket" });
    }
  });

  app.delete("/api/tickets/:id", async (req, res) => {
    try {
      const success = await storage.deleteTicketType(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Ticket type not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete ticket" });
    }
  });

  // Booking routes
  app.post("/api/bookings", async (req, res) => {
    try {
      const validatedData = insertBookingSchema.parse(req.body);
      
      // Check ticket availability
      const ticketType = await storage.getTicketType(validatedData.ticketTypeId);
      if (!ticketType) {
        return res.status(404).json({ error: "Ticket type not found" });
      }
      
      if (ticketType.quantitySold + validatedData.quantity > ticketType.quantity) {
        return res.status(400).json({ error: "Not enough tickets available" });
      }
      
      const booking = await storage.createBooking(validatedData);
      
      // Update ticket quantity sold
      await storage.updateTicketType(validatedData.ticketTypeId, {
        quantitySold: ticketType.quantitySold + validatedData.quantity
      });
      
      // Update event attendee count
      const event = await storage.getEvent(validatedData.eventId);
      if (event) {
        await storage.updateEvent(validatedData.eventId, {
          attendeeCount: event.attendeeCount + validatedData.quantity
        });
      }
      
      res.status(201).json(booking);
    } catch (error) {
      res.status(400).json({ error: "Failed to create booking" });
    }
  });

  app.get("/api/bookings/:id", async (req, res) => {
    try {
      const booking = await storage.getBooking(req.params.id);
      if (!booking) {
        return res.status(404).json({ error: "Booking not found" });
      }
      res.json(booking);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch booking" });
    }
  });

  app.get("/api/events/:eventId/bookings", async (req, res) => {
    try {
      const bookings = await storage.getBookingsByEvent(req.params.eventId);
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch bookings" });
    }
  });

  app.get("/api/my-bookings", async (req, res) => {
    try {
      const { email } = req.query;
      if (!email || typeof email !== "string") {
        return res.status(400).json({ error: "Email is required" });
      }
      
      const bookings = await storage.getBookingsByEmail(email);
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch bookings" });
    }
  });

  app.put("/api/bookings/:id/check-in", async (req, res) => {
    try {
      const booking = await storage.updateBooking(req.params.id, {
        checkedIn: true
      });
      if (!booking) {
        return res.status(404).json({ error: "Booking not found" });
      }
      res.json(booking);
    } catch (error) {
      res.status(400).json({ error: "Failed to check in" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
