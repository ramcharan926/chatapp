import express from "express";
import cors from "cors";

import "dotenv/config";

import fs from "fs";//file system 
import path from "path";

import { clerkMiddleware } from "@clerk/express";

import User from "./models/user.model.js";
import { connectDB } from "./lib/db.js";
import job from "./lib/cron.js";

import clerkWebhook from "./webhooks/clerk.webhook.js";
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import { app, server } from "./lib/socket.js";

const PORT = process.env.PORT;
const FRONTEND_URL = process.env.FRONTEND_URL;

const publicDir = path.join(process.cwd(), "public");

// It's important that you don't parse the webhook event data,
// it should be in the raw format
//// Handles webhook requests sent by Clerk to this endpoint.
// Keeps the request body raw so Clerk's webhook signature can be verified.
// Passes the webhook data to clerkWebhook for processing.
app.use(
  "/api/webhooks/clerk",
  express.raw({ type: "application/json" }),
  clerkWebhook
);

app.use(express.json());
//only cors allow these two requests only
const allowedOrigins = [
  "http://localhost:5173",
  "https://chatapp-six-dun.vercel.app",
];
//t tells the backend which frontend origins are allowed to communicate with it.
//// CORS allows requests from these frontend origins and enables credentials (cookies/auth)
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.use(clerkMiddleware());

app.get("/health", (req, res) => {
  res.status(200).json({ ok: true });
});

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

// If the public directory exists, serve the static files
// This is for the production build
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));

  app.get("/{*any}", (req, res, next) => {
    res.sendFile(path.join(publicDir, "index.html"), (err) => next(err));
  });
}

server.listen(PORT, () => {
  connectDB();
  console.log("Server is up and running on PORT:", PORT);

  if (process.env.NODE_ENV === "production") job.start();
});