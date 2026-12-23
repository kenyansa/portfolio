import type { ReactNode } from "react";

export function Decisions({ children }: { children: ReactNode }) {
  return <div className="mt-8 grid gap-x-12 gap-y-12 lg:grid-cols-2">{children}</div>;
}

export function Decision({ children }: { children: ReactNode }) {
  return <article className="border-t border-ink pt-5">{children}</article>;
}
