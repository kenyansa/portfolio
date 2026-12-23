/**
 * A simplified model of two of Uplifta's rules. Everything the demo knows is here,
 * so it can be tested without a browser.
 */
export interface Family {
  id: string;
  name: string;
}

export const families: Family[] = [
  { id: "7f3a", name: "Achieng" },
  { id: "c21e", name: "Baraka" },
  { id: "9d04", name: "Chebet" },
];

export type PhoneStatus = "waiting" | "sending" | "unsure" | "synced";
export interface SyncRecord {
  family: Family;
  phone: PhoneStatus;
  /** How many copies the registry holds. */
  saved: number;
}
export interface SyncScene {
  step: "online" | "offline" | "sending" | "cut" | "done";
  records: SyncRecord[];
  message: string;
}

export type PaymentStatus = "ready" | "sending" | "unknown" | "paid";
export interface Payment {
  family: Family;
  status: PaymentStatus;
  /** How many times the money arrived. */
  arrived: number;
}
export interface PayScene {
  step: "ready" | "sending" | "unknown" | "done";
  blind: boolean;
  payments: Payment[];
  message: string;
}

export interface DemoState {
  sync: SyncScene;
  pay: PayScene;
}

export type DemoAction =
  | { type: "go-offline" }
  | { type: "record" }
  | { type: "connect" }
  | { type: "cut" }
  | { type: "let-sync-finish" }
  | { type: "restart-sync" }
  | { type: "pay" }
  | { type: "lose-reply" }
  | { type: "let-reply-arrive" }
  | { type: "resolve" }
  | { type: "set-blind"; blind: boolean }
  | { type: "restart-pay" };

/** Two records are needed for the connection to be cut between them. */
export const enoughRecords = 2;

const newSync = (): SyncScene => ({
  step: "online",
  records: [],
  message: "The officer has a signal. Take it away to begin.",
});

const newPay = (paid: Family[], blind: boolean): PayScene => ({
  step: "ready",
  blind,
  payments: paid.map((family) => ({ family, status: "ready", arrived: 0 })),
  message: `${paid.length} families are approved for payment.`,
});

export const initialState = (): DemoState => ({ sync: newSync(), pay: newPay(families, false) });

function finishSync(state: DemoState, message: string): DemoState {
  const records = state.sync.records.map(
    (record): SyncRecord => ({ ...record, phone: "synced", saved: 1 }),
  );
  const pay =
    state.pay.step === "ready"
      ? newPay(
          records.map((record) => record.family),
          state.pay.blind,
        )
      : state.pay;
  return { sync: { step: "done", records, message }, pay };
}

function syncReducer(state: DemoState, action: DemoAction): DemoState {
  const { sync } = state;
  switch (action.type) {
    case "go-offline":
      if (sync.step !== "online") return state;
      return {
        ...state,
        sync: { ...sync, step: "offline", message: "No signal. Records are kept on the phone." },
      };
    case "record": {
      const family = families[sync.records.length];
      if (sync.step !== "offline" || !family) return state;
      return {
        ...state,
        sync: {
          ...sync,
          records: [...sync.records, { family, phone: "waiting", saved: 0 }],
          message: `${family.name} is saved on the phone as ${family.id}.`,
        },
      };
    }
    case "connect":
      if (sync.step === "offline" && sync.records.length >= enoughRecords) {
        const records = sync.records.map((record, index): SyncRecord => {
          if (index === 0) return { ...record, phone: "synced", saved: 1 };
          return index === 1 ? { ...record, phone: "sending" } : record;
        });
        return {
          ...state,
          sync: {
            step: "sending",
            records,
            message: `${records[0]?.family.name} is synced. ${records[1]?.family.name} is on the way.`,
          },
        };
      }
      if (sync.step === "cut") {
        const again = sync.records.find((record) => record.phone === "unsure")?.family;
        return finishSync(
          state,
          `The phone sent ${again?.name} again. The registry already had ${again?.id}, so it kept one. Nothing lost, nothing twice.`,
        );
      }
      return state;
    case "cut": {
      if (sync.step !== "sending") return state;
      const records = sync.records.map(
        (record): SyncRecord =>
          record.phone === "sending" ? { ...record, phone: "unsure", saved: 1 } : record,
      );
      const name = records.find((record) => record.phone === "unsure")?.family.name;
      return {
        ...state,
        sync: {
          step: "cut",
          records,
          message: `The registry saved ${name}, but its answer never reached the phone. The phone cannot know.`,
        },
      };
    }
    case "let-sync-finish":
      if (sync.step !== "sending") return state;
      return finishSync(state, "Everything arrived first time. Now try cutting the connection.");
    default:
      return { ...state, sync: newSync() };
  }
}

function payReducer(state: DemoState, action: DemoAction): DemoState {
  const { pay } = state;
  const last = pay.payments.at(-1);
  if (!last) return state;
  const setLast = (change: Partial<Payment>, rest: Partial<PayScene>): DemoState => ({
    ...state,
    pay: { ...pay, ...rest, payments: [...pay.payments.slice(0, -1), { ...last, ...change }] },
  });

  switch (action.type) {
    case "pay":
      if (pay.step !== "ready") return state;
      return {
        ...state,
        pay: {
          ...pay,
          step: "sending",
          payments: pay.payments.map(
            (payment): Payment =>
              payment === last
                ? { ...payment, status: "sending" }
                : { ...payment, status: "paid", arrived: 1 },
          ),
          message: `The provider has the payment for ${last.family.name}. Its reply is on the way.`,
        },
      };
    case "lose-reply":
      if (pay.step !== "sending") return state;
      return setLast(
        { status: "unknown", arrived: 1 },
        {
          step: "unknown",
          message: `No reply. The money reached ${last.family.name}, but the system cannot see that.`,
        },
      );
    case "let-reply-arrive":
      if (pay.step !== "sending") return state;
      return setLast(
        { status: "paid", arrived: 1 },
        { step: "done", message: "Every reply arrived. Now try losing one." },
      );
    case "resolve":
      if (pay.step !== "unknown") return state;
      return pay.blind
        ? setLast(
            { status: "paid", arrived: 2 },
            {
              step: "done",
              message: `The system took silence for failure and paid again. ${last.family.name} was paid twice.`,
            },
          )
        : setLast(
            { status: "paid", arrived: 1 },
            {
              step: "done",
              message: `The provider says the money arrived. ${last.family.name} was paid once.`,
            },
          );
    case "set-blind":
      return pay.step === "done"
        ? {
            ...state,
            pay: newPay(
              pay.payments.map((payment) => payment.family),
              action.blind,
            ),
          }
        : { ...state, pay: { ...pay, blind: action.blind } };
    default:
      return {
        ...state,
        pay: newPay(
          pay.payments.map((payment) => payment.family),
          pay.blind,
        ),
      };
  }
}

const syncActions: ReadonlySet<DemoAction["type"]> = new Set([
  "go-offline",
  "record",
  "connect",
  "cut",
  "let-sync-finish",
  "restart-sync",
]);

export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  return syncActions.has(action.type) ? syncReducer(state, action) : payReducer(state, action);
}
