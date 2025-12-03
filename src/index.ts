import createApp from "./app";
const app = createApp()

const port = Number(process.env.PORT || 3000) 
app.listen(port);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
