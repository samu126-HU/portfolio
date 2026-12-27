"use client";

import { useState, type FormEvent } from "react";

const reasons = ["Book a photo shoot", "Book a video", "Hire a developer", "Something else"];
const field = "mt-1 w-full border border-muted/60 bg-transparent px-3 py-3 text-ink";

type State = "idle" | "sending" | "sent" | "failed";

/** Sends through Web3Forms, because GitHub Pages cannot run a server. */
export function ContactForm({ accessKey }: { accessKey: string }) {
  const [state, setState] = useState<State>("idle");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("access_key", accessKey);
    data.set("subject", `Portfolio: ${data.get("reason")}`);
    setState("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      if (!(await response.json()).success) throw new Error("rejected");
      form.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  }

  return (
    <form onSubmit={send} className="space-y-5">
      {!accessKey && <p className="border border-dashed border-line p-3 text-muted">[FORM NOT CONNECTED] Add a Web3Forms access key to turn on sending.</p>}
      <label className="block">
        I want to
        <select name="reason" className={`${field} bg-bg`}>
          {reasons.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </label>
      <label className="block">
        Name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="block">
        Email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="block">
        Message
        <textarea name="message" required rows={6} className={field} />
      </label>
      {/* Bots tick this hidden box; people never see it. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" className="hidden" />
      <button
        type="submit"
        disabled={!accessKey || state === "sending"}
        className="min-h-12 cursor-pointer rounded-full bg-ink px-8 font-semibold text-bg disabled:cursor-not-allowed disabled:opacity-50"
      >
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" className="min-h-6">
        {state === "sent" && "Message sent."}
        {state === "failed" && "The message was not sent. Try again, or use the email address instead."}
      </p>
    </form>
  );
}
