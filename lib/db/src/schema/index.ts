import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

// ─── Feedback ─────────────────────────────────────────────────────────────────
export const feedbackTable = pgTable("feedback", {
  id: serial("id").primaryKey(),
  user_name: text("user_name"),
  rating: integer("rating").notNull(),
  feedback: text("feedback"),
  created_at: timestamp("created_at").defaultNow().notNull(),
});

export const insertFeedbackSchema = createInsertSchema(feedbackTable).omit({ id: true, created_at: true });
export type InsertFeedback = z.infer<typeof insertFeedbackSchema>;
export type Feedback = typeof feedbackTable.$inferSelect;

// ─── User Counter ─────────────────────────────────────────────────────────────
// Single-row counter for total completed analyses (no personal data stored)
export const userCounterTable = pgTable("user_counter", {
  id: serial("id").primaryKey(),
  total: integer("total").notNull().default(0),
});
