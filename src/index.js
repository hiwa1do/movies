
import "./net.js";
import express from "express";
import cors from "cors";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import streamRoutes from "./routes/stream.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(join(__dirname, "..", "public")));

// Health check: always returns success while server is running
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

// API routes
app.use("/api", streamRoutes);

// Catch request errors without crashing the server
app.use((err, req, res, next) => {
  console.error(
    `[API ERROR] ${req.method} ${req.originalUrl}`,
    err
  );

  if (res.headersSent) {
    return next(err);
  }

  res.status(500).json({
    error: "Internal server error",
    message: "Something went wrong. The server is still running."
  });
});

const PORT = process.env.PORT || 3000;
const HOST = "0.0.0.0";

app.listen(PORT, HOST, () => {
  console.log(`Movies API running on ${HOST}:${PORT}`);
});
