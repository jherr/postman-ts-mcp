import { useCallback, useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";

type Song = {
  id: number;
  title: string;
  artist: string;
};

export const Route = createFileRoute("/")({
  component: GuitarSongs,
});

function GuitarSongs() {
  const [songs, setSongs] = useState<Song[]>([]);

  useEffect(() => {
    const eventSource = new EventSource("/api/songs/streaming");
    eventSource.onmessage = (event) => {
      setSongs(JSON.parse(event.data));
    };
    return () => eventSource.close();
  }, []);

  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");

  const submitSong = useCallback(async () => {
    await fetch("/api/songs", {
      method: "POST",
      body: JSON.stringify({ title, artist }),
    });
    setTitle("");
    setArtist("");
  }, [title, artist]);

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-800 to-black p-4 text-white"
      style={{
        backgroundImage:
          "radial-gradient(70% 70% at 20% 20%, #1f2937 0%, #111827 60%, #000000 100%)",
      }}
    >
      <div className="w-full max-w-2xl p-8 rounded-xl backdrop-blur-md bg-black/50 shadow-xl border-8 border-black/10">
        <h1 className="text-2xl mb-4">Guitar Songs to Learn</h1>
        <ul className="mb-4 space-y-2">
          {songs?.map((song) => (
            <li
              key={song.id}
              className="bg-white/10 border border-white/20 rounded-lg p-3 backdrop-blur-sm shadow-md"
            >
              <div className="text-lg text-white font-semibold">
                {song.title}
              </div>
              <div className="text-sm text-white/70">by {song.artist}</div>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && artist.trim()) {
                submitSong();
              }
            }}
            placeholder="Song title..."
            className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
          />
          <input
            type="text"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && title.trim()) {
                submitSong();
              }
            }}
            placeholder="Artist..."
            className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
          />
          <button
            disabled={title.trim().length === 0 || artist.trim().length === 0}
            onClick={submitSong}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/50 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors"
          >
            Add Song
          </button>
        </div>
      </div>
    </div>
  );
}
