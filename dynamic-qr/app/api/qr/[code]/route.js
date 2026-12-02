import { NextResponse } from "next/server";
import { getCollection } from "@/lib/mongodb";
import { cleanUrl } from "@/lib/util";

export async function PUT(req, { params }) {
  const { code } = await params;
  const { name, url } = await req.json();
  const update = {};
  if (url !== undefined) {
    const target = cleanUrl(url);
    if (!target) return NextResponse.json({ error: "Sahi link daalo" }, { status: 400 });
    update.url = target;
  }
  if (name !== undefined) update.name = name.trim().slice(0, 60) || "Bina naam";

  const col = await getCollection();
  const res = await col.findOneAndUpdate({ code }, { $set: update }, { returnDocument: "after", projection: { _id: 0 } });
  if (!res) return NextResponse.json({ error: "QR nahi mila" }, { status: 404 });
  return NextResponse.json(res);
}

export async function DELETE(_req, { params }) {
  const { code } = await params;
  const col = await getCollection();
  await col.deleteOne({ code });
  return NextResponse.json({ ok: true });
}
