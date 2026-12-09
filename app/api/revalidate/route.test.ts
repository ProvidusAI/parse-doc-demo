// @vitest-environment node
import { encodeSignatureHeader, SIGNATURE_HEADER_NAME } from "@sanity/webhook";
import { NextRequest } from "next/server";
import { afterEach, expect, test, vi } from "vitest";

const revalidateTag = vi.hoisted(() => vi.fn());
vi.mock("next/cache", () => ({ revalidateTag }));
const { POST } = await import("./route");

const SECRET = "test-secret";
async function call(body: object, secret = SECRET) {
  const json = JSON.stringify(body);
  const sig = await encodeSignatureHeader(json, Date.now(), secret);
  return POST(new NextRequest("http://localhost/api/revalidate", { method: "POST", body: json, headers: { [SIGNATURE_HEADER_NAME]: sig } }));
}
afterEach(() => { vi.unstubAllEnvs(); revalidateTag.mockClear(); });

test("a signed post event clears the blog pages at once", async () => {
  vi.stubEnv("SANITY_REVALIDATE_SECRET", SECRET);
  const res = await call({ _type: "post" });
  expect(res.status).toBe(200);
  expect(revalidateTag).toHaveBeenCalledWith("post", { expire: 0 });
}, 10_000);

test("a call signed with the wrong secret is refused", async () => {
  vi.stubEnv("SANITY_REVALIDATE_SECRET", SECRET);
  expect((await call({ _type: "post" }, "wrong")).status).toBe(401);
  expect(revalidateTag).not.toHaveBeenCalled();
});

test("without the secret set, nothing is cleared", async () => {
  vi.stubEnv("SANITY_REVALIDATE_SECRET", "");
  expect((await call({ _type: "post" })).status).toBe(500);
  expect(revalidateTag).not.toHaveBeenCalled();
});
