// src/lib/db.ts
import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI!;
// const MONGO_URI = "mongodb://localhost:27017";
console.log("ENV CHECK:", process.env.MONGO_URI);

if (!MONGO_URI) {
  throw new Error("MONGO_URI is not defined");
}

// global cache (prevents multiple connections in dev)
let cached = (global as any).mongoose || {
  conn: null,
  promise: null,
};

export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGO_URI, {
      dbName: "klfm-production",
      bufferCommands: false,
    });
  }

  cached.conn = await cached.promise;
  (global as any).mongoose = cached;

  return cached.conn;
}