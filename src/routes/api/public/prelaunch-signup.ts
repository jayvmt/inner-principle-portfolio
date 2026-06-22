import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/prelaunch-signup")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        return Response.json({ ok: true });
      },
    },
  },
});
