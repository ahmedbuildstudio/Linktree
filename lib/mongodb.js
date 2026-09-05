// lib/mongodb.js
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Please add MONGODB_URI to .env.local");
}

const options = {
  serverSelectionTimeoutMS: 30000,
  connectTimeoutMS: 30000,
  socketTimeoutMS: 60000,
  maxPoolSize: 10,
  retryWrites: true,
  w: "majority",
};

let client;
let clientPromise;

export async function connectToDatabase() {
  if (client && clientPromise) {
    return client;
  }

  console.log("🔄 Connecting to MongoDB Atlas...");

  try {
    client = new MongoClient(uri, options);
    clientPromise = client.connect();
    await clientPromise;
    console.log("✅ MongoDB connected successfully!");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    client = undefined;
    clientPromise = null;
    throw err;
  }

  return client;
}
