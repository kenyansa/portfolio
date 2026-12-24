// Counts visits to the site. It stores one number and nothing about the visitor.
import { isbot } from "isbot";

const key = "visits";
// A smaller number is not sent to the page.
const showFrom = 100;

/** @param {string[]} command */
async function redis(...command) {
  // Vercel's Upstash integration sets the KV names. Upstash itself uses the others.
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { authorization: `Bearer ${token}` },
      body: JSON.stringify(command),
      signal: AbortSignal.timeout(2000),
    });
    if (!response.ok) throw new Error(`Redis answered ${response.status}`);
    return Number((await response.json()).result ?? 0);
  } catch (error) {
    console.error("Could not reach the visit counter", error);
    return null;
  }
}

/** @param {number | null} visits */
function answer(visits) {
  return Response.json(
    { visits: visits !== null && visits >= showFrom ? visits : null },
    { headers: { "cache-control": "no-store" } },
  );
}

export async function GET() {
  return answer(await redis("GET", key));
}

/** @param {Request} request */
export async function POST(request) {
  const counts =
    process.env.VERCEL_ENV === "production" &&
    request.headers.get("sec-fetch-site") === "same-origin" &&
    !isbot(request.headers.get("user-agent") ?? "");
  return answer(await (counts ? redis("INCR", key) : redis("GET", key)));
}
