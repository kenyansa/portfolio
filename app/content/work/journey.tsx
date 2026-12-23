const steps = [
  {
    name: "Record the family",
    screen: "A field app that works offline and encrypts what it holds on the phone.",
    system: "Signed uploads that can stop and resume, received by the registry.",
  },
  {
    name: "Check who they are",
    screen: "Admin screens that hide personal data until someone gives a reason to see it.",
    system: "A vault service holds the keys, and every reveal is audited.",
  },
  {
    name: "Approve the payment",
    screen: "One person prepares a batch, and someone else approves it.",
    system: "A double-entry ledger reserves the money.",
  },
  {
    name: "Pay",
    screen: "Live tracking of each payment, including “Outcome unknown”.",
    system: "Each provider has its own queue, and is asked for a status before any retry.",
  },
  {
    name: "Prove it",
    screen: "Reconciliation cases, dashboards and an audit explorer.",
    system: "Nightly matching against each provider’s statement, and an audit log that shows tampering.",
  },
];

export function Journey() {
  return (
    <ol className="mt-6 border-t border-ink">
      {steps.map((step) => (
        <li key={step.name} className="grid gap-x-8 gap-y-3 border-b border-line py-5 md:grid-cols-3">
          <h3 className="text-lg">{step.name}</h3>
          <p>
            <span className="block text-sm text-muted">On screen</span>
            {step.screen}
          </p>
          <p>
            <span className="block text-sm text-muted">Behind it</span>
            {step.system}
          </p>
        </li>
      ))}
    </ol>
  );
}
