// Returns the visitor's country code. On Vercel this comes from the
// x-vercel-ip-country header; locally it is null.
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const country = request.headers.get("x-vercel-ip-country");
  return Response.json({ country }, { headers: { "Cache-Control": "private, no-store" } });
}
