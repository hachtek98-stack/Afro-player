import React, { createContext, useContext, useReducer, useEffect, useRef, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { db } from "./firebase";
import { collection, getDocs, addDoc, doc, setDoc } from "firebase/firestore";

// ============================================================================
// Types & Interfaces
// ============================================================================

export interface Artist {
  id: string;
  name: string;
  region: string;
  profile_image: string;
  genres: string[];
}

export interface Track {
  id: string;
  title: string;
  audio_file: string;
  cover_image: string;
  artist_ref?: string;
  artist_name: string;
  duration: number;
  artist?: Artist;
}

export interface User {
  uid: string;
  email: string;
  liked_tracks: string[];
}

export interface MusicState {
  // Data
  artists: Artist[];
  tracks: Track[];
  user: User | null;
  likedTrackIds: string[];

  // Player state
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;

  // UI state
  loading: boolean;
  error: string | null;
}

type MusicAction =
  | { type: "SET_ARTISTS"; payload: Artist[] }
  | { type: "SET_TRACKS"; payload: Track[] }
  | { type: "SET_USER"; payload: User | null }
  | { type: "SET_LIKED_TRACKS"; payload: string[] }
  | { type: "SET_CURRENT_TRACK"; payload: Track | null }
  | { type: "SET_PLAYING"; payload: boolean }
  | { type: "SET_TIME"; payload: number }
  | { type: "SET_DURATION"; payload: number }
  | { type: "ADD_LIKED_TRACK"; payload: string }
  | { type: "REMOVE_LIKED_TRACK"; payload: string }
  | { type: "ADD_ARTIST"; payload: Artist }
  | { type: "ADD_TRACK"; payload: Track }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null };

// ============================================================================
// Demo Data (Fallback)
// ============================================================================

const DEMO_ARTISTS: Artist[] = [
  {
    id: "artist-1",
    name: "Farah Ali",
    region: "Djibouti City",
    profile_image: "https://via.placeholder.com/200?text=Farah+Ali",
    genres: ["Afrobeats", "Pop"],
  },
  {
    id: "artist-2",
    name: "Hassan Mohamed",
    region: "Tadjourah",
    profile_image: "https://via.placeholder.com/200?text=Hassan+Mohamed",
    genres: ["Traditional", "Fusion"],
  },
  {
    id: "artist-3",
    name: "Amina Osman",
    region: "Obock",
    profile_image: "https://via.placeholder.com/200?text=Amina+Osman",
    genres: ["Jazz", "Soul"],
  },
];

const DEMO_TRACKS: Track[] = [
  {
    id: "track-1",
    title: "Djibouti Dreams",
    audio_file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover_image: "https://via.placeholder.com/300?text=Djibouti+Dreams",
    artist_ref: "artist-1",
    artist_name: "Farah Ali",
    duration: 180,
  },
  {
    id: "track-2",
    title: "Red Sea Rhythms",
    audio_file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover_image: "https://via.placeholder.com/300?text=Red+Sea+Rhythms",
    artist_ref: "artist-2",
    artist_name: "Hassan Mohamed",
    duration: 240,
  },
  {
    id: "track-3",
    title: "Horn of Africa",
    audio_file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover_image: "https://via.placeholder.com/300?text=Horn+of+Africa",
    artist_ref: "artist-3",
    artist_name: "Amina Osman",
    duration: 210,
  },
];

// ============================================================================
// Reducer
// ============================================================================

const initialState: MusicState = {
  artists: DEMO_ARTISTS,
  tracks: DEMO_TRACKS,
  user: null,
  likedTrackIds: [],
  currentTrack: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  loading: false,
  error: null,
};

function musicReducer(state: MusicState, action: MusicAction): MusicState {
  switch (action.type) {
    case "SET_ARTISTS":
      return { ...state, artists: action.payload };
    case "SET_TRACKS":
      return { ...state, tracks: action.payload };
    case "SET_USER":
      return { ...state, user: action.payload };
    case "SET_LIKED_TRACKS":
      return { ...state, likedTrackIds: action.payload };
    case "SET_CURRENT_TRACK":
      return { ...state, currentTrack: action.payload, currentTime: 0 };
    case "SET_PLAYING":
      return { ...state, isPlaying: action.payload };
    case "SET_TIME":
      return { ...state, currentTime: action.payload };
    case "SET_DURATION":
      return { ...state, duration: action.payload };
    case "ADD_LIKED_TRACK":
      return {
        ...state,
        likedTrackIds: [...state.likedTrackIds, action.payload],
      };
    case "REMOVE_LIKED_TRACK":
      return {
        ...state,
        likedTrackIds: state.likedTrackIds.filter((id) => id !== action.payload),
      };
    case "ADD_ARTIST":
      return { ...state, artists: [...state.artists, action.payload] };
    case "ADD_TRACK":
      return { ...state, tracks: [...state.tracks, action.payload] };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

// ============================================================================
// Context & Provider
// ============================================================================

interface MusicContextType extends MusicState {
  dispatch: React.Dispatch<MusicAction>;
  playTrack: (track: Track) => void;
  pauseTrack: () => void;
  togglePlayPause: () => void;
  seekTo: (time: number) => void;
  likeTrack: (trackId: string) => void;
  unlikeTrack: (trackId: string) => void;
  isTrackLiked: (trackId: string) => boolean;
  getFavoriteTracks: () => Track[];
  searchTracks: (query: string) => Track[];
  addArtist: (artist: Artist) => Promise<void>;
  addTrack: (track: Track) => Promise<void>;
  audioRef: React.RefObject<HTMLAudioElement | null>;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export function MusicProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(musicReducer, initialState);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Load liked tracks from AsyncStorage on mount
  useEffect(() => {
    const loadLikedTracks = async () => {
      try {
        const stored = await AsyncStorage.getItem("liked_tracks");
        if (stored) {
          dispatch({ type: "SET_LIKED_TRACKS", payload: JSON.parse(stored) });
        }
      } catch (error) {
        console.error("Failed to load liked tracks:", error);
      }
    };
    loadLikedTracks();
  }, []);

  // Persist liked tracks to AsyncStorage
  useEffect(() => {
    const persistLikedTracks = async () => {
      try {
        await AsyncStorage.setItem("liked_tracks", JSON.stringify(state.likedTrackIds));
      } catch (error) {
        console.error("Failed to persist liked tracks:", error);
      }
    };
    persistLikedTracks();
  }, [state.likedTrackIds]);

  // Load Data from Firestore (or fallback to Demo)
  useEffect(() => {
    const loadData = async () => {
      // If no API key, stick with demo data
      if (!process.env.EXPO_PUBLIC_FIREBASE_API_KEY) {
        console.log("No Firebase config found, using DEMO_DATA");
        return;
      }

      dispatch({ type: "SET_LOADING", payload: true });

      try {
        // Fetch Artists
        const artistsSnapshot = await getDocs(collection(db, "artists"));
        if (!artistsSnapshot.empty) {
          const artistsData = artistsSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          })) as Artist[];
          dispatch({ type: "SET_ARTISTS", payload: artistsData });
        } else {
            // Optional: Write demo data to Firestore if empty?
            // For now, just keep demo data in state if firestore is empty?
            // Or better, let the reducer initial state stay.
            // But if connection worked and returned empty list, we should probably show empty.
            // The initial state has DEMO_DATA. If we want to replace it only when we find data:
            // If the collection is strictly empty, we might want to start fresh or seed it.
            // Let's assume if we connect and it's empty, we use empty or fallback.
            // But to avoid "flashing" demo data then empty, we should probably clear demo data before fetch?
            // Actually, keeping demo data as "fallback" usually means "if offline or no backend".
            // If backend exists but is empty, it should probably show empty.
            // However, for this template, let's replace state only if we got docs.
        }

        // Fetch Tracks
        const tracksSnapshot = await getDocs(collection(db, "tracks"));
        if (!tracksSnapshot.empty) {
          const tracksData = tracksSnapshot.docs.map(doc => ({
             id: doc.id,
             ...doc.data()
          })) as Track[];
          dispatch({ type: "SET_TRACKS", payload: tracksData });
        }

      } catch (error) {
        console.error("Failed to load from Firestore:", error);
        dispatch({ type: "SET_ERROR", payload: "Failed to load data from server." });
      } finally {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    };

    loadData();
  }, []);


  const playTrack = (track: Track) => {
    dispatch({ type: "SET_CURRENT_TRACK", payload: track });
    dispatch({ type: "SET_PLAYING", payload: true });
  };

  const pauseTrack = () => {
    dispatch({ type: "SET_PLAYING", payload: false });
  };

  const togglePlayPause = () => {
    dispatch({ type: "SET_PLAYING", payload: !state.isPlaying });
  };

  const seekTo = (time: number) => {
    dispatch({ type: "SET_TIME", payload: time });
  };

  const likeTrack = (trackId: string) => {
    if (!state.likedTrackIds.includes(trackId)) {
      dispatch({ type: "ADD_LIKED_TRACK", payload: trackId });
    }
  };

  const unlikeTrack = (trackId: string) => {
    dispatch({ type: "REMOVE_LIKED_TRACK", payload: trackId });
  };

  const isTrackLiked = (trackId: string) => {
    return state.likedTrackIds.includes(trackId);
  };

  const getFavoriteTracks = () => {
    return state.tracks.filter((track) => state.likedTrackIds.includes(track.id));
  };

  const searchTracks = (query: string) => {
    const lowerQuery = query.toLowerCase();
    return state.tracks.filter(
      (track) =>
        track.title.toLowerCase().includes(lowerQuery) ||
        track.artist_name.toLowerCase().includes(lowerQuery)
    );
  };

  const addArtist = async (artist: Artist) => {
    dispatch({ type: "ADD_ARTIST", payload: artist });

    // Sync to Firestore
    if (process.env.EXPO_PUBLIC_FIREBASE_API_KEY) {
      try {
         // If artist has an ID already (generated by frontend uuid?), use setDoc, else addDoc
         // The frontend likely generates IDs for local state.
         // Let's assume we want to use the ID provided in payload.
         await setDoc(doc(db, "artists", artist.id), {
             name: artist.name,
             region: artist.region,
             profile_image: artist.profile_image,
             genres: artist.genres
         });
      } catch (e) {
          console.error("Error adding artist to Firestore:", e);
      }
    }
  };

  const addTrack = async (track: Track) => {
    dispatch({ type: "ADD_TRACK", payload: track });

    // Sync to Firestore
    if (process.env.EXPO_PUBLIC_FIREBASE_API_KEY) {
      try {
         await setDoc(doc(db, "tracks", track.id), {
             title: track.title,
             audio_file: track.audio_file,
             cover_image: track.cover_image,
             artist_ref: track.artist_ref || null,
             artist_name: track.artist_name,
             duration: track.duration
         });
      } catch (e) {
          console.error("Error adding track to Firestore:", e);
      }
    }
  };

  const value: MusicContextType = {
    ...state,
    dispatch,
    playTrack,
    pauseTrack,
    togglePlayPause,
    seekTo,
    likeTrack,
    unlikeTrack,
    isTrackLiked,
    getFavoriteTracks,
    searchTracks,
    addArtist,
    addTrack,
    audioRef,
  };

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (context === undefined) {
    throw new Error("useMusic must be used within a MusicProvider");
  }
  return context;
}
