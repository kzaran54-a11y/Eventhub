import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, decimal, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const events = pgTable("events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  imageUrl: text("image_url").notNull(),
  venue: text("venue").notNull(),
  address: text("address").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date"),
  organizerId: varchar("organizer_id").notNull(),
  organizerName: text("organizer_name").notNull(),
  status: text("status").notNull().default("published"),
  attendeeCount: integer("attendee_count").notNull().default(0),
});

export const insertEventSchema = createInsertSchema(events).omit({
  id: true,
  attendeeCount: true,
});

export type InsertEvent = z.infer<typeof insertEventSchema>;
export type Event = typeof events.$inferSelect;

export const ticketTypes = pgTable("ticket_types", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  eventId: varchar("event_id").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  quantity: integer("quantity").notNull(),
  quantitySold: integer("quantity_sold").notNull().default(0),
});

export const insertTicketTypeSchema = createInsertSchema(ticketTypes).omit({
  id: true,
  quantitySold: true,
});

export type InsertTicketType = z.infer<typeof insertTicketTypeSchema>;
export type TicketType = typeof ticketTypes.$inferSelect;

export const bookings = pgTable("bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  eventId: varchar("event_id").notNull(),
  ticketTypeId: varchar("ticket_type_id").notNull(),
  userId: varchar("user_id"),
  attendeeName: text("attendee_name").notNull(),
  attendeeEmail: text("attendee_email").notNull(),
  quantity: integer("quantity").notNull(),
  totalPrice: decimal("total_price", { precision: 10, scale: 2 }).notNull(),
  qrCode: text("qr_code").notNull(),
  status: text("status").notNull().default("confirmed"),
  bookedAt: timestamp("booked_at").notNull().default(sql`now()`),
  checkedIn: boolean("checked_in").notNull().default(false),
});

export const insertBookingSchema = createInsertSchema(bookings).omit({
  id: true,
  bookedAt: true,
  qrCode: true,
  checkedIn: true,
});

export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookings.$inferSelect;
