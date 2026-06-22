import { createServerFn } from "@tanstack/react-start";

export const testDynamicImport = createServerFn({ method: "POST" })
  .handler(async () => {
    const { render } = await import("@react-email/render");
    const React = await import("react");
    const el = React.createElement("div", null, "Hello");
    const html = await render(el);
    return { ok: true, htmlPreview: html.slice(0, 20) };
  });
