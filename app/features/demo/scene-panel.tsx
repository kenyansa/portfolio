import type { ReactNode } from "react";

/** Its height is fixed for each layout, so nothing moves when the demo loads or changes. */
export function ScenePanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="min-h-[39rem] rounded-xl bg-surface p-4 sm:min-h-[32.5rem] sm:p-6">
      <h3 className="text-2xl">{title}</h3>
      {children}
    </section>
  );
}
