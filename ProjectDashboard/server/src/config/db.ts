import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDB(): Promise<void> {
  try {
    await mongoose.connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10_000,
    });
    console.log("MongoDB connected✅");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes("Atlas") || msg.includes("mongodb.net")) {
      console.error(
        "\nAtlas tip: open MongoDB Atlas → Network Access → add your current IP (or 0.0.0.0/0 for dev only).\n" +
          "Also confirm the user/password in MONGODB_URI and that the cluster is running.\n",
      );
    } else if (msg.includes("ECONNREFUSED") || msg.includes("127.0.0.1")) {
      console.error(
        "\nLocal MongoDB is not running. Start mongod, use `docker compose up -d` in the server folder, or point MONGODB_URI to Atlas.\n",
      );
    }
    process.exit(1);
  }
}
