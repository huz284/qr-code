import { NextResponse } from "next/server";
import { getCollection } from "@/lib/mongodb";
import { newCode, cleanUrl } from "@/lib/util";

export const dynamic = "force-dynamic";

export async function GET() {
  const col = await getCollection();
  const items = await col.find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).toArray();
  return NextResponse.json(items);
}

export async function POST(req) {
  const { name, url } = await req.json();
  const target = cleanUrl(url || "");
  if (!target) return NextResponse.json({ error: "Sahi link daalo (http:// ya https:// se shuru)" }, { status: 400 });

  const col = await getCollection();
  const doc = {
    code: newCode(),
    name: (name || "").trim().slice(0, 60) || "Bina naam",
    url: target,
    scans: 0,
    createdAt: new Date(),
  };
  await col.insertOne(doc);
  delete doc._id;
  return NextResponse.json(doc, { status: 201 });
}
