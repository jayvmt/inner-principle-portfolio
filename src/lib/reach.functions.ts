import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const subscribeSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(255),
});

export const subscribeToReach = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => subscribeSchema.parse(input))
  .handler(async ({ data }) => {
    const apiKey = process.env.HOSTINGER_REACH_API_KEY;
    const listId = process.env.HOSTINGER_REACH_LIST_ID;

    if (!apiKey || !listId) {
      console.error("Hostinger Reach secrets missing");
      throw new Error("Subscription service is not configured.");
    }

    const res = await fetch(
      `https://developers.hostinger.com/api/reach/v1/contact-lists/${listId}/contacts`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: data.email,
          first_name: data.firstName,
        }),
      },
    );

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error("Hostinger Reach error", res.status, text);
      if (res.status === 409 || /already|exist/i.test(text)) {
        return { ok: true, alreadySubscribed: true as const };
      }
      throw new Error("We couldn't add you right now. Please try again shortly.");
    }

    return { ok: true, alreadySubscribed: false as const };
  });
