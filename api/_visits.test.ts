import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { GET, POST } from "./visits.mjs";

const browser = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";
const redis = vi.fn<typeof fetch>();

const visit = (headers = {}) =>
  POST(
    new Request("https://example.com/api/visits", {
      method: "POST",
      headers: { "user-agent": browser, "sec-fetch-site": "same-origin", ...headers },
    }),
  );
const commands = () => redis.mock.calls.map(([, options]) => JSON.parse(String(options?.body)));

beforeEach(() => {
  vi.stubGlobal("fetch", redis);
  vi.stubEnv("KV_REST_API_URL", "https://redis.example");
  vi.stubEnv("KV_REST_API_TOKEN", "token");
  vi.stubEnv("VERCEL_ENV", "production");
  redis.mockReset().mockImplementation(async () => Response.json({ result: 100 }));
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

test("a visit adds one and returns the count", async () => {
  expect(await (await visit()).json()).toEqual({ visits: 100 });
  expect(commands()).toEqual([["INCR", "visits"]]);
});

test("reading does not add to the count", async () => {
  // Redis sends a stored number back as text.
  redis.mockResolvedValue(Response.json({ result: "250" }));
  expect(await (await GET()).json()).toEqual({ visits: 250 });
  expect(commands()).toEqual([["GET", "visits"]]);
});

test("a count under 100 stays hidden", async () => {
  redis.mockResolvedValue(Response.json({ result: 99 }));
  expect(await (await visit()).json()).toEqual({ visits: null });
});

test.each([
  ["bots", { "user-agent": "Googlebot/2.1 (+http://www.google.com/bot.html)" }],
  ["other sites", { "sec-fetch-site": "cross-site" }],
])("%s are not counted", async (_, headers) => {
  await visit(headers);
  expect(commands()).toEqual([["GET", "visits"]]);
});

test("preview deployments are not counted", async () => {
  vi.stubEnv("VERCEL_ENV", "preview");
  await visit();
  expect(commands()).toEqual([["GET", "visits"]]);
});

test("there is no count without a database", async () => {
  for (const name of ["KV_REST_API_URL", "KV_REST_API_TOKEN", "UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN"]) {
    vi.stubEnv(name, undefined);
  }
  const response = await visit();
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ visits: null });
  expect(redis).not.toHaveBeenCalled();
});

test("a database failure gives no count", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  redis.mockRejectedValue(new Error("offline"));
  const response = await visit();
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ visits: null });
});
