import { pgTable, text, varchar, timestamp, jsonb } from "drizzle-orm/pg-core";

export const workflows = pgTable("workflows", {
  id: varchar("id").primaryKey(),
  user_id: varchar("user_id").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  metadata: jsonb("metadata"),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});