import { v4 as uuidv4 } from "uuid";
import { db } from "../../db/client";
import { eq } from "drizzle-orm";
import { workflows, nodes, edges } from "../../db/schema";

export async function createWorkflow(data: {
  user_id: string;
  name: string;
  description?: string;
  metadata?: Record<string, any>;
  nodes?: Array<{
    id?: string;
    type: string;
    data: any;
    position_x?: number;
    position_y?: number;
  }>;
  edges?: Array<{
    id?: string;
    source_node_id: string;
    target_node_id: string;
    condition_label?: string;
  }>;
}) {
  const workflowId = uuidv4();
console.log("Creating workflow with ID:", data);
const wk =  await db.insert(workflows).values({
    id: workflowId,
    user_id: data.user_id,
    name: data.name,
    description: data.description,
    metadata: data.metadata || null,
  }).returning();
  console.log("Inserted workflo:", wk);

  if (data.nodes) {
    for (const node of data.nodes) {
      const nodeId = node.id || uuidv4();
     const nd = await db.insert(nodes).values({
        id: nodeId,
        workflow_id: workflowId,
        type: node.type,
        data: node.data,
        position_x: node.position_x?.toString() || null,
        position_y: node.position_y?.toString() || null,
      }).returning();
        
    }
  }

  if (data.edges) {
    for (const edge of data.edges) {
      const edgeId = edge.id || uuidv4();
     const eg = await db.insert(edges).values({
        id: edgeId,
        workflow_id: workflowId,
        source_node_id: edge.source_node_id,
        target_node_id: edge.target_node_id,
        condition_label: edge.condition_label || null,
      });
      console.log("Inserted node:", eg);
    }
  }
  return { id: workflowId };
}

export async function getWorkflowById(workflowId: string) {
  const workflow = await db.select().from(workflows).where(eq(workflows.id, workflowId)).limit(1);
  if (workflow.length === 0) {
    return null;
  }
  const nodesData = await db.select().from(nodes).where(eq(nodes.workflow_id, workflowId));
  const edgesData = await db.select().from(edges).where(eq(edges.workflow_id, workflowId));
  return {workflow: workflow[0], nodes: nodesData, edges: edgesData};
}