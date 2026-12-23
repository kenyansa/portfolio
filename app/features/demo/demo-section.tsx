import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ScenePanel } from "./scene-panel";

const Demo = lazy(() => import("./demo"));

const scenes = [
  {
    title: "1. Record without a signal",
    steps: [
      "The phone has no signal, so each family is saved on it under an ID of its own.",
      "The signal returns and the phone starts to send.",
      "The connection drops. The registry saved the record, but the phone never heard back.",
      "The phone sends it again. The registry knows the ID and keeps one record.",
    ],
  },
  {
    title: "2. Pay when a reply goes missing",
    steps: [
      "The system sends a payment and the provider pays the family.",
      "The provider’s reply is lost, so the payment is marked “Outcome unknown”.",
      "The system asks the provider what happened before doing anything else.",
      "The money arrived. The payment is marked paid, once.",
    ],
  },
];

/** What is shown before the demo loads, and always without JavaScript. */
function Diagram() {
  return scenes.map((scene) => (
    <ScenePanel key={scene.title} title={scene.title}>
      <ol className="mt-5 border-l border-line">
        {scene.steps.map((step) => (
          <li
            key={step}
            className="relative pb-5 pl-6 before:absolute before:top-2 before:-left-[5px] before:size-2.5 before:rounded-full before:bg-accent"
          >
            {step}
          </li>
        ))}
      </ol>
    </ScenePanel>
  ));
}

export function DemoSection() {
  const area = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!area.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(area.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="no-print mt-8 -mx-3 rounded-2xl bg-tint p-3 sm:mx-0 sm:p-6">
      <div ref={area} data-demo className="grid gap-4 lg:grid-cols-2">
        {near ? (
          <Suspense fallback={<Diagram />}>
            <Demo />
          </Suspense>
        ) : (
          <Diagram />
        )}
      </div>
      <p className="mt-4 px-1 text-base">
        A simplified model with made-up families. It runs in your browser and sends nothing.
      </p>
    </div>
  );
}
