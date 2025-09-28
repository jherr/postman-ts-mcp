import { createFileRoute } from "@tanstack/react-router";

import { addSong, getSongs } from "@/mcp-songs";

export const Route = createFileRoute("/api/songs")({
  server: {
    handlers: {
      GET: () => Response.json(getSongs()),
      POST: async ({ request }) => {
        const { title, artist } = await request.json();
        addSong(title, artist);
        return Response.json(getSongs());
      },
    },
  },
});
