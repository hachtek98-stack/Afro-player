import React, { useEffect } from "react";
import { Platform } from "react-native";
import { useMusic } from "@/lib/music-context";
import { useAudioPlayer } from "expo-audio";

export function AudioPlayer() {
  if (Platform.OS === "web") {
    return <WebAudioPlayer />;
  }
  return <MobileAudioPlayer />;
}

function WebAudioPlayer() {
  const { currentTrack, isPlaying, currentTime, dispatch, audioRef } = useMusic();

  // Media Session API for Web
  useEffect(() => {
    if (!currentTrack || !("mediaSession" in navigator)) return;

    navigator.mediaSession.metadata = new MediaMetadata({
      title: currentTrack.title,
      artist: currentTrack.artist_name,
      artwork: [
        {
          src: currentTrack.cover_image,
          sizes: "512x512",
          type: "image/jpeg",
        },
      ],
    });

    navigator.mediaSession.setActionHandler("play", () => {
      dispatch({ type: "SET_PLAYING", payload: true });
    });
    navigator.mediaSession.setActionHandler("pause", () => {
      dispatch({ type: "SET_PLAYING", payload: false });
    });
  }, [currentTrack, dispatch]);

  // Handle Play/Pause
  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play().catch((e) => {
        console.warn("Autoplay blocked or error:", e);
        dispatch({ type: "SET_PLAYING", payload: false });
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, audioRef, dispatch]);

  // Handle Seek
  useEffect(() => {
    if (!audioRef.current) return;
    const diff = Math.abs(audioRef.current.currentTime - currentTime);
    if (diff > 1.5) {
      audioRef.current.currentTime = currentTime;
    }
  }, [currentTime, audioRef]);

  return (
    <audio
      ref={audioRef}
      src={currentTrack?.audio_file}
      onTimeUpdate={(e) => {
        dispatch({ type: "SET_TIME", payload: e.currentTarget.currentTime });
      }}
      onLoadedMetadata={(e) => {
        dispatch({ type: "SET_DURATION", payload: e.currentTarget.duration });
        if (isPlaying) {
          e.currentTarget.play().catch(console.error);
        }
      }}
      onEnded={() => {
        dispatch({ type: "SET_PLAYING", payload: false });
        dispatch({ type: "SET_TIME", payload: 0 });
      }}
      style={{ display: "none" }}
    />
  );
}

function MobileAudioPlayer() {
  const { currentTrack, isPlaying, currentTime, dispatch } = useMusic();

  const player = useAudioPlayer(currentTrack?.audio_file ?? "");

  // Sync Play/Pause
  useEffect(() => {
    if (isPlaying) {
      player.play();
    } else {
      player.pause();
    }
  }, [isPlaying, player]);

  // Sync Seek
  useEffect(() => {
    const diff = Math.abs(player.currentTime - currentTime);
    if (diff > 1.5) {
      player.seekTo(currentTime);
    }
  }, [currentTime, player]);

  // Listen to player events (polling for now as simple fallback)
  useEffect(() => {
    const interval = setInterval(() => {
      if (player.playing) {
        dispatch({ type: "SET_TIME", payload: player.currentTime });
      }
    }, 500);

    return () => clearInterval(interval);
  }, [player, dispatch]);

  // Update duration
  useEffect(() => {
    if (player.duration > 0) {
      dispatch({ type: "SET_DURATION", payload: player.duration });
    }
  }, [player.duration, dispatch]);

  // Handle Lock Screen (Media Session)
  useEffect(() => {
    if (currentTrack) {
      player.setActiveForLockScreen(true, {
        title: currentTrack.title,
        artist: currentTrack.artist_name,
        artworkUrl: currentTrack.cover_image,
      });
    } else {
      player.setActiveForLockScreen(false);
    }

    return () => player.setActiveForLockScreen(false);
  }, [currentTrack, player]);

  return null;
}
