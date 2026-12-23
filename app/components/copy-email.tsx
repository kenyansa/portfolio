import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied");
    } catch {
      setMessage("Could not copy");
    }
  }

  return (
    <span className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <a className="link-band inline-flex min-h-11 items-center text-xl font-semibold tracking-tight sm:text-4xl" href={`mailto:${email}`}>
        {email}
      </a>
      <button type="button" className="button-band cursor-pointer" onClick={copy}>
        Copy
      </button>
      <output>{message}</output>
    </span>
  );
}
