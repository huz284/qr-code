import { NextResponse } from "next/server";
import { getCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET(_req, { params }) {
  const { code } = await params;
  const col = await getCollection();
  const doc = await col.findOneAndUpdate({ code }, { $inc: { scans: 1 } });
  if (!doc) return new NextResponse("Ye QR code maujood nahi hai", { status: 404 });

  // 307 + no-store taake browser purana link cache na kare
  const res = NextResponse.redirect(doc.url, 307);
  res.headers.set("Cache-Control", "no-store");
  return res;
}
