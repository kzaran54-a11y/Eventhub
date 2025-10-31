import { 
  type User, 
  type InsertUser,
  type Event,
  type InsertEvent,
  type TicketType,
  type InsertTicketType,
  type Booking,
  type InsertBooking
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Event methods
  getEvent(id: string): Promise<Event | undefined>;
  getAllEvents(): Promise<Event[]>;
  getEventsByCategory(category: string): Promise<Event[]>;
  searchEvents(query: string): Promise<Event[]>;
  getEventsByOrganizer(organizerId: string): Promise<Event[]>;
  createEvent(event: InsertEvent): Promise<Event>;
  updateEvent(id: string, event: Partial<InsertEvent>): Promise<Event | undefined>;
  deleteEvent(id: string): Promise<boolean>;

  // Ticket Type methods
  getTicketType(id: string): Promise<TicketType | undefined>;
  getTicketTypesByEvent(eventId: string): Promise<TicketType[]>;
  createTicketType(ticketType: InsertTicketType): Promise<TicketType>;
  updateTicketType(id: string, ticketType: Partial<InsertTicketType>): Promise<TicketType | undefined>;
  deleteTicketType(id: string): Promise<boolean>;

  // Booking methods
  getBooking(id: string): Promise<Booking | undefined>;
  getBookingsByEvent(eventId: string): Promise<Booking[]>;
  getBookingsByUser(userId: string): Promise<Booking[]>;
  getBookingsByEmail(email: string): Promise<Booking[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBooking(id: string, booking: Partial<InsertBooking>): Promise<Booking | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private events: Map<string, Event>;
  private ticketTypes: Map<string, TicketType>;
  private bookings: Map<string, Booking>;

  constructor() {
    this.users = new Map();
    this.events = new Map();
    this.ticketTypes = new Map();
    this.bookings = new Map();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Event methods
  async getEvent(id: string): Promise<Event | undefined> {
    return this.events.get(id);
  }

  async getAllEvents(): Promise<Event[]> {
    return Array.from(this.events.values()).sort(
      (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    );
  }

  async getEventsByCategory(category: string): Promise<Event[]> {
    return Array.from(this.events.values())
      .filter((event) => event.category.toLowerCase() === category.toLowerCase())
      .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  }

  async searchEvents(query: string): Promise<Event[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.events.values())
      .filter((event) => 
        event.title.toLowerCase().includes(lowerQuery) ||
        event.description.toLowerCase().includes(lowerQuery) ||
        event.venue.toLowerCase().includes(lowerQuery) ||
        event.category.toLowerCase().includes(lowerQuery)
      )
      .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  }

  async getEventsByOrganizer(organizerId: string): Promise<Event[]> {
    return Array.from(this.events.values())
      .filter((event) => event.organizerId === organizerId)
      .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
  }

  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const id = randomUUID();
    const event: Event = { 
      ...insertEvent, 
      id,
      status: insertEvent.status || "published",
      attendeeCount: 0
    };
    this.events.set(id, event);
    return event;
  }

  async updateEvent(id: string, updateData: Partial<InsertEvent>): Promise<Event | undefined> {
    const event = this.events.get(id);
    if (!event) return undefined;
    
    const updated: Event = { ...event, ...updateData };
    this.events.set(id, updated);
    return updated;
  }

  async deleteEvent(id: string): Promise<boolean> {
    return this.events.delete(id);
  }

  // Ticket Type methods
  async getTicketType(id: string): Promise<TicketType | undefined> {
    return this.ticketTypes.get(id);
  }

  async getTicketTypesByEvent(eventId: string): Promise<TicketType[]> {
    return Array.from(this.ticketTypes.values())
      .filter((ticket) => ticket.eventId === eventId);
  }

  async createTicketType(insertTicketType: InsertTicketType): Promise<TicketType> {
    const id = randomUUID();
    const ticketType: TicketType = { 
      ...insertTicketType,
      description: insertTicketType.description ?? null,
      id,
      quantitySold: 0
    };
    this.ticketTypes.set(id, ticketType);
    return ticketType;
  }

  async updateTicketType(id: string, updateData: Partial<InsertTicketType>): Promise<TicketType | undefined> {
    const ticketType = this.ticketTypes.get(id);
    if (!ticketType) return undefined;
    
    const updated: TicketType = { ...ticketType, ...updateData };
    this.ticketTypes.set(id, updated);
    return updated;
  }

  async deleteTicketType(id: string): Promise<boolean> {
    return this.ticketTypes.delete(id);
  }

  // Booking methods
  async getBooking(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async getBookingsByEvent(eventId: string): Promise<Booking[]> {
    return Array.from(this.bookings.values())
      .filter((booking) => booking.eventId === eventId)
      .sort((a, b) => new Date(b.bookedAt).getTime() - new Date(a.bookedAt).getTime());
  }

  async getBookingsByUser(userId: string): Promise<Booking[]> {
    return Array.from(this.bookings.values())
      .filter((booking) => booking.userId === userId)
      .sort((a, b) => new Date(b.bookedAt).getTime() - new Date(a.bookedAt).getTime());
  }

  async getBookingsByEmail(email: string): Promise<Booking[]> {
    return Array.from(this.bookings.values())
      .filter((booking) => booking.attendeeEmail === email)
      .sort((a, b) => new Date(b.bookedAt).getTime() - new Date(a.bookedAt).getTime());
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const qrCode = `EVENT-${insertBooking.eventId}-${id}`;
    const booking: Booking = { 
      ...insertBooking,
      userId: insertBooking.userId ?? null,
      id,
      status: insertBooking.status || "confirmed",
      qrCode,
      bookedAt: new Date(),
      checkedIn: false
    };
    this.bookings.set(id, booking);
    return booking;
  }

  async updateBooking(id: string, updateData: Partial<InsertBooking>): Promise<Booking | undefined> {
    const booking = this.bookings.get(id);
    if (!booking) return undefined;
    
    const updated: Booking = { ...booking, ...updateData };
    this.bookings.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
