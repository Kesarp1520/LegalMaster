import { sql } from "drizzle-orm";
import { pgTable, text, varchar, json, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const documents = pgTable("documents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
  title: text("title").notNull(),
  originalText: text("original_text").notNull(),
  simplifiedText: text("simplified_text"),
  highlights: json("highlights").$type<{
    obligations: Array<{ text: string; start: number; end: number }>;
    risks: Array<{ text: string; start: number; end: number }>;
    deadlines: Array<{ text: string; start: number; end: number }>;
  }>(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const laws = pgTable("laws", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  category: text("category").notNull(),
  title: text("title").notNull(),
  section: text("section").notNull(),
  description: text("description").notNull(),
  content: text("content").notNull(),
  simplifiedExplanation: text("simplified_explanation"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertDocumentSchema = createInsertSchema(documents).pick({
  title: true,
  originalText: true,
  userId: true,
});

export const insertLawSchema = createInsertSchema(laws).pick({
  category: true,
  title: true,
  section: true,
  description: true,
  content: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertDocument = z.infer<typeof insertDocumentSchema>;
export type Document = typeof documents.$inferSelect;
export type InsertLaw = z.infer<typeof insertLawSchema>;
export type Law = typeof laws.$inferSelect;
