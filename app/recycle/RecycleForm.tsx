"use client";

import { useState } from "react";

const FIELD =
  "rounded-[.4rem] border border-border-strong bg-surface px-3.5 py-2.5 text-[14px] outline-none transition-colors focus:border-accent";

/** Sends through the concierge inbox, with the equipment details as the message. */
export function RecycleForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  if (status === "sent") {
    return (
      <div className="rounded-[.4rem] border border-border-strong p-8 text-center" role="status">
        <p className="text-[14px] font-semibold text-text">Request received.</p>
        <p className="mt-2 text-[13px] text-muted">
          A specialist will follow up within one business day about shipping or pickup.
        </p>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    try {
      const res = await fetch("/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: get("name"),
          email: get("email"),
          topic: "Recycle equipment",
          message: [
            `Equipment: ${get("equipment")}`,
            `Brand and model: ${get("brand") || "Not given"}`,
            `Quantity: ${get("quantity")}`,
            `Condition: ${get("condition")}`,
            `Pickup ZIP: ${get("zip")}`,
          ].join("\n"),
          website: get("website"), // honeypot
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error);
      }
      setStatus("sent");
    } catch (err) {
      setStatus("idle");
      setError((err instanceof Error && err.message) || "Could not send your request. Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="r-equipment" className="text-[12px] font-medium text-muted">
          Equipment
        </label>
        <select id="r-equipment" name="equipment" className={FIELD}>
          <option>Oxygen concentrator, home</option>
          <option>Oxygen concentrator, portable</option>
          <option>CPAP or BiPAP machine</option>
          <option>Other respiratory equipment</option>
        </select>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="r-brand" className="text-[12px] font-medium text-muted">
          Brand and model
        </label>
        <input id="r-brand" name="brand" maxLength={120} className={FIELD} />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="r-quantity" className="text-[12px] font-medium text-muted">
          Quantity
        </label>
        <input id="r-quantity" name="quantity" type="number" min={1} max={500} defaultValue={1} required className={FIELD} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="r-condition" className="text-[12px] font-medium text-muted">
          Condition
        </label>
        <select id="r-condition" name="condition" className={FIELD}>
          <option>Working</option>
          <option>Not working</option>
          <option>Not sure</option>
        </select>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="r-zip" className="text-[12px] font-medium text-muted">
          Pickup ZIP code
        </label>
        <input id="r-zip" name="zip" inputMode="numeric" maxLength={5} pattern="[0-9]{5}" autoComplete="postal-code" required className={FIELD} />
      </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="r-name" className="text-[12px] font-medium text-muted">
          Your name
        </label>
        <input id="r-name" name="name" maxLength={120} autoComplete="name" required className={FIELD} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="r-email" className="text-[12px] font-medium text-muted">
          Email
        </label>
        <input id="r-email" name="email" type="email" maxLength={200} autoComplete="email" required className={FIELD} />
      </div>
      </div>
      {/* Honeypot: hidden from real users, only bots fill it in. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="r-website">Website</label>
        <input id="r-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {error && (
        <p className="text-[13px] text-accent-warm" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 inline-flex w-fit cursor-pointer items-center rounded-[.4rem] bg-accent px-7 py-3.5 text-[13px] font-semibold text-accent-ink transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Request a shipping label or pickup"}
      </button>
    </form>
  );
}
