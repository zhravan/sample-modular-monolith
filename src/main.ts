import { buildApp } from "./app.js";
import { env } from "./config/env.js";

const app = buildApp();

try {
  await app.listen({ host: env.HOST, port: env.PORT });
} catch (error) {
  app.log.error(error, "Failed to start Orbit");
  process.exitCode = 1;
}
