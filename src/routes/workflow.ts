import Elysia, { status } from "elysia";
import * as z from "../validors/workflow.zod";
import { createWorkflow } from "../services/workflow";

const routes = new Elysia();

routes.post("/workflows", async ({body}) => {
  const parsed = z.CreateWorkflowSchema.parse(body);
  const workflow = await createWorkflow(parsed);
  return {status:"success", id: workflow.id};
});

export { routes };