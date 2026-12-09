// Sanity calls this when a post is published, changed, unpublished or deleted (webhook set up in sanity.io/manage).
// It clears the cached blog pages so the next visitor gets the new version; the 60-second timer stays as a backup.
import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { POST_TAG } from "@/sanity/blog";

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return NextResponse.json({ error: "SANITY_REVALIDATE_SECRET is not set" }, { status: 500 });
  // checks Sanity's signature, then waits until the published change can be read back
  const { isValidSignature, body } = await parseBody<{ _type?: string }>(req, secret, true);
  if (!isValidSignature) return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  if (body?._type !== "post") return NextResponse.json({ revalidated: false, reason: "not a post" });
  revalidateTag(POST_TAG, { expire: 0 });
  return NextResponse.json({ revalidated: true });
}
