import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";

export type LeadCaptureVariant = "light" | "dark";

interface LeadCaptureFormProps {
  ctaLabel?: string;
  variant?: LeadCaptureVariant;
  trustMessage?: string;
  className?: string;
}

interface SubscriptionPayload {
  firstName: string;
  email: string;
}

/**
 * Hostinger Reach integration placeholder.
 *
 * TODO: Connect to Hostinger Reach API.
 * Replace the simulated delay below with a real fetch call, e.g.:
 *
 *   await fetch("https://api.hostinger.com/reach/v1/contacts", {
 *     method: "POST",
 *     headers: {
 *       "Authorization": `Bearer ${HOSTINGER_REACH_API_KEY}`,
 *       "Content-Type": "application/json",
 *     },
 *     body: JSON.stringify({
 *       list_id: HOSTINGER_REACH_LIST_ID,
 *       first_name: payload.firstName,
 *       email: payload.email,
 *     }),
 *   });
 *
 * The API key should be stored as a secret (server-side env) and the
 * actual request should be made from a server function - never expose
 * the key in client code.
 */
async function handleReachSubscription(payload: SubscriptionPayload): Promise<void> {
  // Simulate network latency for now.
  await new Promise((resolve) => setTimeout(resolve, 900));

  if (!payload.email.includes("@")) {
    throw new Error("Please enter a valid email address.");
  }
  // Real integration goes here.
  return;
}

export function LeadCaptureForm({
  ctaLabel = "Join the Early Reader List",
  variant = "light",
  trustMessage = "No spam. Exclusive updates only.",
  className = "",
}: LeadCaptureFormProps) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const isDark = variant === "dark";

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!firstName.trim()) {
      setErrorMsg("Please enter your first name.");
      setStatus("error");
      return;
    }
    if (!email.trim()) {
      setErrorMsg("Please enter your email address.");
      setStatus("error");
      return;
    }
    if (!consent) {
      setErrorMsg("Please confirm you'd like to receive updates.");
      setStatus("error");
      return;
    }

    try {
      setStatus("loading");
      await handleReachSubscription({ firstName: firstName.trim(), email: email.trim() });
      setStatus("success");
      setFirstName("");
      setEmail("");
      setConsent(false);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        className={`rounded-2xl border p-6 md:p-8 text-center ${
          isDark
            ? "border-white/15 bg-white/5 text-[var(--cream)]"
            : "border-[var(--ink)]/10 bg-white text-[var(--ink)]"
        } ${className}`}
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--crimson)]/10 text-[var(--crimson)]">
          <Check size={24} strokeWidth={2.2} />
        </div>
        <h3 className="font-display text-2xl md:text-3xl">You're on the list.</h3>
        <p className={`mt-3 text-sm md:text-base ${isDark ? "text-[var(--cream)]/75" : "text-[var(--ink)]/70"}`}>
          Thank you for joining the Early Reader List. We'll keep you updated on the launch of <span className="italic">9 Principles</span>.
        </p>
      </div>
    );
  }

  const inputBase =
    "w-full rounded-md border px-4 py-3 text-base outline-none transition-colors placeholder:text-[var(--ink)]/40 focus:border-[var(--crimson)] focus:ring-2 focus:ring-[var(--crimson)]/15";
  const inputCls = isDark
    ? `${inputBase} border-white/20 bg-white/5 text-[var(--cream)] placeholder:text-[var(--cream)]/40`
    : `${inputBase} border-[var(--ink)]/15 bg-white text-[var(--ink)]`;

  return (
    <form
      onSubmit={onSubmit}
      className={`space-y-4 ${className}`}
      noValidate
      aria-label="Early reader signup form"
    >
      <div>
        <label htmlFor="lcf-firstName" className="sr-only">First name</label>
        <input
          id="lcf-firstName"
          type="text"
          autoComplete="given-name"
          placeholder="First name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className={inputCls}
          maxLength={80}
          required
        />
      </div>
      <div>
        <label htmlFor="lcf-email" className="sr-only">Email address</label>
        <input
          id="lcf-email"
          type="email"
          autoComplete="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputCls}
          maxLength={255}
          required
        />
      </div>

      <label className={`flex items-start gap-3 text-sm cursor-pointer ${isDark ? "text-[var(--cream)]/80" : "text-[var(--ink)]/70"}`}>
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 accent-[var(--crimson)] cursor-pointer"
        />
        <span>
          I'd like to receive exclusive updates about <span className="italic">9 Principles</span> from Samresh Kumar.
        </span>
      </label>

      {status === "error" && errorMsg && (
        <p className="text-sm text-[var(--crimson)]" role="alert">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="group inline-flex w-full items-center justify-center gap-3 bg-[var(--crimson)] px-6 py-4 font-condensed uppercase tracking-[0.22em] text-xs text-[var(--cream)] hover:bg-[var(--crimson-deep)] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === "loading" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Submitting…
          </>
        ) : (
          <>
            {ctaLabel} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </button>

      <p className={`text-center text-[11px] font-condensed uppercase tracking-[0.22em] ${isDark ? "text-[var(--cream)]/60" : "text-[var(--ink)]/55"}`}>
        {trustMessage}
      </p>
    </form>
  );
}
