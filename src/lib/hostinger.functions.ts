import { createServerFn } from "@tanstack/react-start";

type Input = { email: string; firstName: string };

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export const addHostingerContact = createServerFn({ method: "POST" })
  .inputValidator((data: Input) => {
    if (!data || typeof data.email !== "string" || typeof data.firstName !== "string") {
      throw new Error("Invalid input");
    }
    const email = data.email.trim().toLowerCase();
    const firstName = data.firstName.trim();
    if (!EMAIL_RE.test(email) || email.length > 320) throw new Error("Invalid email");
    if (firstName.length < 1 || firstName.length > 100) throw new Error("Invalid name");
    return { email, firstName };
  })
  .handler(async ({ data }) => {
    const token = process.env.HOSTINGER_API_TOKEN;
    if (!token) {
      // Don't break the signup flow if the token isn't configured.
      return { ok: false, skipped: true as const };
    }

    const res = await fetch("https://developers.hostinger.com/api/reach/v1/contacts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email: data.email,
        name: data.firstName,
      }),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      // Log server-side; surface a generic flag to the caller.
      console.error("Hostinger Reach add contact failed", res.status, text);
      return { ok: false, status: res.status };
    }

    return { ok: true };
  });
