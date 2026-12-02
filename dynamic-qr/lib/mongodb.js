import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI .env.local mein set karo");

let clientPromise;
if (!global._mongoClientPromise) {
  global._mongoClientPromise = new MongoClient(uri).connect();
}
clientPromise = global._mongoClientPromise;

export async function getCollection() {
  const client = await clientPromise;
  const col = client.db().collection("qrcodes");
  await col.createIndex({ code: 1 }, { unique: true });
  return col;
}
