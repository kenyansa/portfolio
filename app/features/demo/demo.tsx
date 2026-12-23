import { useReducer, useRef, type ReactNode } from "react";
import {
  demoReducer,
  enoughRecords,
  families,
  initialState,
  type DemoAction,
  type PaymentStatus,
  type PhoneStatus,
} from "./model";
import { ScenePanel } from "./scene-panel";

interface Move {
  label: string;
  action: DemoAction;
}

const phoneText: Record<PhoneStatus, [string, string]> = {
  waiting: ["On the phone", "text-muted"],
  sending: ["Sending", "text-accent"],
  unsure: ["Not sure", "text-warn"],
  synced: ["Synced", "text-ok"],
};
const paymentText: Record<PaymentStatus, [string, string]> = {
  ready: ["Approved", "text-muted"],
  sending: ["Sent", "text-accent"],
  unknown: ["Outcome unknown", "text-warn"],
  paid: ["Paid", "text-ok"],
};

function Rows({ headings, rows, caption }: { headings: string[]; rows: ReactNode[][]; caption: string }) {
  return (
    <table className="mt-5 w-full table-fixed border-collapse text-left text-base">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b border-ink">
          {headings.map((heading) => (
            <th key={heading} scope="col" className="py-2 pr-2 align-bottom text-sm font-medium">
              {heading}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {families.map((family, index) => (
          <tr key={family.id} className="h-14 border-b border-line">
            {rows[index]?.map((cell, column) => (
              <td key={headings[column]} className="py-1 pr-2 leading-tight">
                {cell}
              </td>
            )) ?? (
              <td colSpan={headings.length} className="text-muted">
                Not recorded
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function FamilyName({ name, id }: { name: string; id: string }) {
  return (
    <>
      {name}
      <span className="block font-mono text-sm text-muted">{id}</span>
    </>
  );
}

/** The main button stays in place as its label changes, so keyboard focus is not lost. */
function Controls({
  main,
  other,
  dispatch,
}: {
  main: Move & { disabled?: boolean };
  other: Move | null;
  dispatch: (action: DemoAction) => void;
}) {
  const mainButton = useRef<HTMLButtonElement>(null);
  return (
    <div className="mt-4 flex min-h-24 flex-wrap content-start gap-2 sm:min-h-11">
      <button ref={mainButton} type="button" className="button" onClick={() => dispatch(main.action)}>
        {main.label}
      </button>
      {other && (
        <button
          type="button"
          className="button-quiet"
          onClick={() => {
            dispatch(other.action);
            mainButton.current?.focus();
          }}
        >
          {other.label}
        </button>
      )}
    </div>
  );
}

function Message({ children }: { children: string }) {
  return (
    <output className="mt-4 block min-h-24 sm:min-h-20">{children}</output>
  );
}

export default function Demo() {
  const [{ sync, pay }, dispatch] = useReducer(demoReducer, undefined, initialState);

  const syncMoves = (): [Move, Move | null] => {
    const connect: Move = { label: "Reconnect", action: { type: "connect" } };
    switch (sync.step) {
      case "online":
        return [{ label: "Go offline", action: { type: "go-offline" } }, null];
      case "offline": {
        const record: Move = { label: "Record a family", action: { type: "record" } };
        if (sync.records.length === families.length) return [connect, null];
        return [record, sync.records.length >= enoughRecords ? connect : null];
      }
      case "sending":
        return [
          { label: "Cut the connection", action: { type: "cut" } },
          { label: "Let it finish", action: { type: "let-sync-finish" } },
        ];
      case "cut":
        return [connect, null];
      default:
        return [{ label: "Start again", action: { type: "restart-sync" } }, null];
    }
  };

  const payMoves = (): [Move, Move | null] => {
    switch (pay.step) {
      case "ready":
        return [{ label: `Pay ${pay.payments.length} families`, action: { type: "pay" } }, null];
      case "sending":
        return [
          { label: "Lose the reply", action: { type: "lose-reply" } },
          { label: "Let it arrive", action: { type: "let-reply-arrive" } },
        ];
      case "unknown":
        return [
          { label: pay.blind ? "Send it again" : "Ask the provider", action: { type: "resolve" } },
          null,
        ];
      default:
        return [{ label: "Start again", action: { type: "restart-pay" } }, null];
    }
  };

  const [syncMain, syncOther] = syncMoves();
  const [payMain, payOther] = payMoves();

  return (
    <>
      <ScenePanel title="1. Record without a signal">
        <Rows
          caption="Each family on the phone and in the registry"
          headings={["Family", "Phone says", "Registry has"]}
          rows={sync.records.map(({ family, phone, saved }) => [
            <FamilyName key="name" {...family} />,
            <span key="phone" className={phoneText[phone][1]}>
              {phoneText[phone][0]}
            </span>,
            saved === 0 ? "Nothing yet" : "1 record",
          ])}
        />
        <Message>{sync.message}</Message>
        <Controls main={syncMain} other={syncOther} dispatch={dispatch} />
      </ScenePanel>

      <ScenePanel title="2. Pay when a reply goes missing">
        <Rows
          caption="Each payment as the system sees it, and how often the money arrived"
          headings={["Family", "System says", "Money arrived"]}
          rows={pay.payments.map(({ family, status, arrived }) => [
            <FamilyName key="name" {...family} />,
            <span key="status" className={paymentText[status][1]}>
              {paymentText[status][0]}
            </span>,
            <span key="arrived" className={arrived > 1 ? "font-semibold text-bad" : ""}>
              {["Not yet", "Once", "Twice"][arrived]}
            </span>,
          ])}
        />
        <Message>{pay.message}</Message>
        <Controls main={payMain} other={payOther} dispatch={dispatch} />
        <label className="mt-2 flex min-h-11 w-fit cursor-pointer items-center gap-3 text-base">
          <input
            type="checkbox"
            className="size-5 accent-accent"
            checked={pay.blind}
            onChange={(event) => dispatch({ type: "set-blind", blind: event.target.checked })}
          />
          Retry blindly
        </label>
      </ScenePanel>
    </>
  );
}
