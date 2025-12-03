import Elysia, { status } from "elysia";
import * as z from "../validors/workflow.zod";
import { createWorkflow,getWorkflowById } from "../services/workflow";

const routes = new Elysia();

routes.post("/workflows", async ({body}) => {
  const parsed = z.CreateWorkflowSchema.parse(body);
  const workflow = await createWorkflow(parsed);
  return {status:"success", id: workflow.id};
});
routes.get("/workflows/:id", async ({params}) => {
  const workflow = await getWorkflowById(params.id);
  if(!workflow){
    return {status:"error", message: "Workflow not found"};
  }
  return {status:"success", data: workflow};
});

export { routes };