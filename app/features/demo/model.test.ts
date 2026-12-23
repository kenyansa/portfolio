import { describe, expect, it } from "vitest";
import { demoReducer, families, initialState, type DemoAction } from "./model";

type Simple = Exclude<DemoAction["type"], "set-blind">;
const run = (types: Simple[], start = initialState()) =>
  types.reduce((state, type) => demoReducer(state, { type }), start);
const offlineWithThree: Simple[] = ["go-offline", "record", "record", "record"];

describe("recording offline", () => {
  it("keeps records on the phone and sends nothing", () => {
    const { sync } = run(offlineWithThree);
    expect(sync.records.map((r) => [r.phone, r.saved])).toEqual(families.map(() => ["waiting", 0]));
  });

  it("records only while offline, and no more than the families there are", () => {
    expect(run(["record"]).sync.records).toHaveLength(0);
    expect(run([...offlineWithThree, "record"]).sync.records).toHaveLength(families.length);
  });

  it("does not sync before there is something to cut between", () => {
    expect(run(["go-offline", "record", "connect"]).sync.step).toBe("offline");
  });

  it("leaves the phone unsure about a record the registry has", () => {
    const { sync } = run([...offlineWithThree, "connect", "cut"]);
    expect(sync.records.map((r) => [r.phone, r.saved])).toEqual([
      ["synced", 1],
      ["unsure", 1],
      ["waiting", 0],
    ]);
  });

  it.each<[string, Simple[]]>([
    ["after a cut", ["connect", "cut", "connect"]],
    ["without a cut", ["connect", "let-sync-finish"]],
  ])("ends with one copy of each record %s", (_, steps) => {
    const { sync } = run([...offlineWithThree, ...steps]);
    expect(sync.step).toBe("done");
    expect(sync.records.map((r) => [r.phone, r.saved])).toEqual(families.map(() => ["synced", 1]));
  });
});

describe("paying", () => {
  it("pays the families that were recorded", () => {
    const { pay } = run(["go-offline", "record", "record", "connect", "let-sync-finish"]);
    expect(pay.payments.map((p) => p.family)).toEqual(families.slice(0, 2));
  });

  it("shows a lost reply as unknown, not failed", () => {
    const { pay } = run(["pay", "lose-reply"]);
    expect(pay.payments.at(-1)).toMatchObject({ status: "unknown", arrived: 1 });
  });

  it("pays once when it asks first", () => {
    const { pay } = run(["pay", "lose-reply", "resolve"]);
    expect(pay.payments.map((p) => p.arrived)).toEqual([1, 1, 1]);
  });

  it("pays twice when it retries blindly", () => {
    const blind = demoReducer(initialState(), { type: "set-blind", blind: true });
    const { pay } = run(["pay", "lose-reply", "resolve"], blind);
    expect(pay.payments.map((p) => p.arrived)).toEqual([1, 1, 2]);
  });

  it("starts again when the approach changes after the end", () => {
    const done = run(["pay", "lose-reply", "resolve"]);
    const { pay } = demoReducer(done, { type: "set-blind", blind: true });
    expect(pay).toMatchObject({ step: "ready", blind: true });
  });

  it("ignores steps out of order", () => {
    const start = initialState();
    expect(run(["lose-reply", "resolve", "let-reply-arrive", "cut", "connect"], start)).toEqual(start);
  });
});
