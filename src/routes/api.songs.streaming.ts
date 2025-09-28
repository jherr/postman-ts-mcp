import { createFileRoute } from "@tanstack/react-router";

import { getSongs, subscribeToSongs } from "@/mcp-songs";

export const Route = createFileRoute("/api/songs/streaming")({
  server: {
    handlers: {
      GET: () => {
        const stream = new ReadableStream({
          start(controller) {
            function ping() {
              try {
                controller.enqueue(`event: ping\n\n`);
                setTimeout(ping, 1000);
              } catch {}
            }
            ping();
            const unsubscribe = subscribeToSongs((songs) => {
              controller.enqueue(`data: ${JSON.stringify(songs)}\n\n`);
            });
            const songs = getSongs();
            controller.enqueue(`data: ${JSON.stringify(songs)}\n\n`);
            return () => unsubscribe();
          },
        });
        return new Response(stream, {
          headers: { "Content-Type": "text/event-stream" },
        });
      },
    },
  },
});
