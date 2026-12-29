// Same-origin proxy to the Render backend.
//
// Why: browser booking submits failed generically even though the backend
// API works when called directly and CORS preflight looks OK. Routing all
// frontend calls through /api/backend/* removes CORS, mixed-content and
// NEXT_PUBLIC_API_KEY misconfiguration from the equation entirely — the
// browser only ever talks to swediana.se, Vercel forwards server-side.
//
// Allowlist only: public booking/lead endpoints the site actually uses.
// Admin, leads-list and other backend routes are NOT proxied.
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Render free/starter can cold-start; allow time for wake-up.
export const maxDuration = 60;

const BACKEND =
  process.env.BACKEND_API_URL || "https://swediana-backend.onrender.com";

// method + first path segment(s) allowed through the proxy
const ALLOWED: Record<string, string[]> = {
  GET: ["cleaning/locked-dates", "moving/locked-dates", "bygg/locked-dates"],
  POST: [
    "cleaning",
    "moving",
    "bygg",
    "phone",
    "prices",
    "discount/validate-discount",
    "contact/submit",
    "foretagstad/submit",
  ],
};

function isAllowed(method: string, segments: string[]): boolean {
  const path = segments.join("/");
  const prefixes = ALLOWED[method] ?? [];
  return prefixes.some((p) => path === p || path.startsWith(p + "/"));
}

async function handler(
  req: NextRequest,
  ctx: { params: Promise<{ path: string[] }> },
) {
  const { path: segments } = await ctx.params;
  const method = req.method.toUpperCase();

  if (!segments?.length || !isAllowed(method, segments)) {
    return NextResponse.json(
      { message: "Not found" },
      { status: 404 },
    );
  }

  const target = `${BACKEND}/${segments.map(encodeURIComponent).join("/")}${req.nextUrl.search}`;
  const body =
    method === "GET" || method === "HEAD" ? undefined : await req.text();

  try {
    const res = await fetch(target, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body || undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(55_000),
    });
    const text = await res.text();
    // Pass backend status + body through verbatim so the UI can surface
    // the real reason (e.g. duplicate/booked date) instead of generic.
    return new NextResponse(text, {
      status: res.status,
      headers: {
        "Content-Type":
          res.headers.get("content-type") || "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      {
        message:
          "Servern svarar inte just nu. Försök igen om en stund eller ring 010-808 56 25.",
      },
      { status: 502 },
    );
  }
}

export const GET = handler;
export const POST = handler;
