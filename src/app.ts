import Fastify from "fastify";

export function buildApp() {
  const app = Fastify({
    logger: {
      level: process.env.LOG_LEVEL ?? "info",
      redact: ["req.headers.authorization"],
    },
  });

  app.get("/health", async () => ({
    status: "ok",
    service: "orbit",
  }));

  return app;
}
