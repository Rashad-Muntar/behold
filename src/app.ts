import Elysia from "elysia";
import { routes } from "./routes/workflow";

export default function createApp() {
    const app = new Elysia();
    app.use(routes);

    app.get("health", () => ({ status: "ok" }));
    return app;
}
