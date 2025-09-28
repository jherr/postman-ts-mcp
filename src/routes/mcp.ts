import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { createFileRoute } from "@tanstack/react-router";
import z from "zod";

import { handleMcpRequest } from "@/utils/mcp-handler";

import { addSong, getSongs } from "@/mcp-songs";

const server = new McpServer({
  name: "learning-songs-server",
  version: "1.0.0",
});

server.registerTool(
  "addSong",
  {
    title: "Tool to add a song to the guitar learning list",
    description: "Add a song to the list of guitar songs to learn",
    inputSchema: {
      title: z.string().describe("The title of the song"),
      artist: z.string().describe("The artist of the song"),
    },
  },
  ({ title, artist }) => ({
    content: [{ type: "text", text: JSON.stringify(addSong(title, artist)) }],
  })
);

server.registerTool(
  "getSongs",
  {
    title: "Tool to get the list of guitar songs to learn",
    description: "Get the current list of guitar songs to learn",
  },
  () => ({ content: [{ type: "text", text: JSON.stringify(getSongs()) }] })
);

export const Route = createFileRoute("/mcp")({
  server: {
    handlers: {
      POST: async ({ request }) => handleMcpRequest(request, server),
    },
  },
});
