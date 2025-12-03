import { v4 as uuidv4 } from "uuid";
import { db } from "../../db/client";
import { workflows, nodes, edges } from "../../db/schema";

export async function createWorkflow(data: {
  user_id: string;
  name: string;
  description?: string;
  metadata?:string;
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

  await db.insert(workflows).values({
    id: workflowId,
    user_id: data.user_id,
    name: data.name,
    description: data.description,
    metadata: data.metadata || null,
  });

  if (data.nodes) {
    for (const node of data.nodes) {
      const nodeId = node.id || uuidv4();
      await db.insert(nodes).values({
        id: nodeId,
        workflow_id: workflowId,
        type: node.type,
        data: node.data,
        position_x: node.position_x?.toString() || null,
        position_y: node.position_y?.toString() || null,
      });
    }
  }

  if (data.edges) {
    for (const edge of data.edges) {
      const edgeId = edge.id || uuidv4();
      await db.insert(edges).values({
        id: edgeId,
        workflow_id: workflowId,
        source_node_id: edge.source_node_id,
        target_node_id: edge.target_node_id,
        condition_label: edge.condition_label || null,
      });
    }
  }

  return { id: workflowId };
}