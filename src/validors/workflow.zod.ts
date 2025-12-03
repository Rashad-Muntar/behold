import { z } from "zod";

export const NodeDataSchema = z.object({
  // flexible for now: front-end will supply typed JSON depending on node.type
});

export const CreateNodeSchema = z.object({
  id: z.string().optional(),
  type: z.string(),
  data: z.record(z.string(), z.any()),
  position_x: z.number().optional(),
  position_y: z.number().optional(),
});

export const CreateWorkflowSchema = z.object({
  id: z.string().optional(),
  user_id: z.string(),
  name: z.string().min(1),
  description: z.string().optional(),
  nodes: z.array(CreateNodeSchema).optional(),
  edges: z.array(z.object({
    id: z.string().optional(),
    source_node_id: z.string(),
    target_node_id: z.string(),
    condition_label: z.string().optional()
  })).optional()
});
