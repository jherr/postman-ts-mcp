import fs from "node:fs";

const songsPath = "./guitar-songs.json";

// In-memory songs storage
const songs = fs.existsSync(songsPath)
  ? JSON.parse(fs.readFileSync(songsPath, "utf8"))
  : [
      {
        id: 1,
        title: "Stairway to Heaven",
        artist: "Led Zeppelin",
      },
      {
        id: 2,
        title: "Hotel California",
        artist: "Eagles",
      },
      {
        id: 3,
        title: "Wonderwall",
        artist: "Oasis",
      },
    ];

// Subscription callbacks per userID
let subscribers: ((songs: Song[]) => void)[] = [];

export type Song = {
  id: number;
  title: string;
  artist: string;
};

// Get the songs for a user
export function getSongs(): Song[] {
  return songs;
}

// Add a song to the list
export function addSong(title: string, artist: string) {
  songs.push({ id: songs.length + 1, title, artist });
  fs.writeFileSync(songsPath, JSON.stringify(songs, null, 2));
  notifySubscribers();
}

// Subscribe to song list changes
export function subscribeToSongs(callback: (songs: Song[]) => void) {
  subscribers.push(callback);
  callback(songs);
  return () => {
    subscribers = subscribers.filter((cb) => cb !== callback);
  };
}

// Notify all subscribers of the song list
function notifySubscribers() {
  for (const cb of subscribers) {
    try {
      cb(songs);
    } catch {}
  }
}
