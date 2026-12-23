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
    <span className="flex flex-wrap items-center gap-3">
      <a className="link inline-flex min-h-11 items-center" href={`mailto:${email}`}>
        {email}
      </a>
      <button type="button" className="button-quiet" onClick={copy}>
        Copy
      </button>
      <output>{message}</output>
    </span>
  );
}
