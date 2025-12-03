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

export const nodes = pgTable("nodes", {
  id: varchar("id").primaryKey(),
  workflow_id: varchar("workflow_id").references(() => workflows.id).notNull(),
  type: varchar("type").notNull(), // e.g., trigger, message, condition, api
  data: jsonb("data").notNull(),
  position_x: text("position_x"),
  position_y: text("position_y"),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

export const edges = pgTable("edges", {
  id: varchar("id").primaryKey(),
  workflow_id: varchar("workflow_id").references(() => workflows.id).notNull(),
  source_node_id: varchar("source_node_id").references(() => nodes.id).notNull(),
  target_node_id: varchar("target_node_id").references(() => nodes.id).notNull(),
  condition_label: text("condition_label"), // optional label for conditional edges
  created_at: timestamp("created_at").defaultNow().notNull(),
});