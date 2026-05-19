// src/lib/db.ts
import mongoose from "mongoose";
export const runtime = "nodejs";
// global cache (prevents multiple connections in dev)
let cached = (global as any).mongoose || {
  conn: null,
  promise: null,
};

export async function connectDB() {
  const MONGO_URI = process.env.MONGO_URI;

  if (!MONGO_URI) {
    throw new Error("MONGO_URI is not defined");
  }

  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGO_URI, {
      dbName: "klfm",
      bufferCommands: false,
    });
  }

  cached.conn = await cached.promise;
  (global as any).mongoose = cached;

  return cached.conn;
}