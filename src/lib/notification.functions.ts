import { createServerFn } from "@tanstack/react-start";

const SITE_NAME = "inner-principle-portfolio";
const SENDER_DOMAIN = "info.samreshkumar.com";
const FROM_DOMAIN = "info.samreshkumar.com";

function generateToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export const notifyPrelaunchSignup = createServerFn({ method: "POST" })
  .inputValidator((data: { email: string; firstName: string }) => {
    if (!data || typeof data.email !== "string" || typeof data.firstName !== "string") {
      throw new Error("Invalid input");
    }
    return { email: data.email.trim().toLowerCase(), firstName: data.firstName.trim() };
  })
  .handler(async ({ data }) => {
    const [{ render }, React, { supabaseAdmin }] = await Promise.all([
      import("@react-email/render"),
      import("react"),
      import("@/integrations/supabase/client.server"),
    ]);

    const { TEMPLATES } = await import("./email-templates/registry");
    const template = TEMPLATES["prelaunch-signup-notification"];
    if (!template) {
      console.error("Template not found");
      return { ok: false };
    }

    const recipient = "samresh.kumar@gmail.com";
    const messageId = crypto.randomUUID();
    const idempotencyKey = messageId;

    const element = React.createElement(template.component, data);
    const html = await render(element);
    const plainText = await render(element, { plainText: true });
    const subject =
      typeof template.subject === "function"
        ? template.subject(data)
        : template.subject;

    const unsubscribeToken = generateToken();

    await supabaseAdmin.from("email_send_log").insert({
      message_id: messageId,
      template_name: "prelaunch-signup-notification",
      recipient_email: recipient,
      status: "pending",
    });

    await supabaseAdmin.from("email_unsubscribe_tokens").upsert(
      { token: unsubscribeToken, email: recipient.toLowerCase() },
      { onConflict: "email", ignoreDuplicates: true }
    );

    const { error: enqueueError } = await supabaseAdmin.rpc("enqueue_email", {
      queue_name: "transactional_emails",
      payload: {
        message_id: messageId,
        to: recipient,
        from: `${SITE_NAME} <noreply@${FROM_DOMAIN}>`,
        sender_domain: SENDER_DOMAIN,
        subject,
        html,
        text: plainText,
        purpose: "transactional",
        label: "prelaunch-signup-notification",
        idempotency_key: idempotencyKey,
        unsubscribe_token: unsubscribeToken,
        queued_at: new Date().toISOString(),
      },
    });

    if (enqueueError) {
      console.error("Failed to enqueue notification email", enqueueError);
      await supabaseAdmin.from("email_send_log").insert({
        message_id: messageId,
        template_name: "prelaunch-signup-notification",
        recipient_email: recipient,
        status: "failed",
        error_message: "Failed to enqueue email",
      });
      return { ok: false };
    }

    return { ok: true };
  });
