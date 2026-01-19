import React from "react";
import { View, Text, Pressable, Image } from "react-native";
import { useMusic } from "@/lib/music-context";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

interface MiniPlayerProps {
  onPress?: () => void;
}

/**
 * MiniPlayer Component
 *
 * Displays a compact player at the bottom of the screen when a track is playing.
 * Shows cover, title, artist, and play/pause button.
 * Tap to open full-screen player.
 */
export function MiniPlayer({ onPress }: MiniPlayerProps) {
  const { currentTrack, isPlaying, togglePlayPause } = useMusic();
  const colors = useColors();

  if (!currentTrack) return null;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 0.5,
          paddingHorizontal: 12,
          paddingVertical: 8,
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        },
        pressed && { opacity: 0.7 },
      ]}
    >
      {/* Cover Image */}
      <Image
        source={{ uri: currentTrack.cover_image }}
        style={{
          width: 40,
          height: 40,
          borderRadius: 4,
          backgroundColor: colors.border,
        }}
      />

      {/* Title & Artist */}
      <View style={{ flex: 1 }}>
        <Text
          numberOfLines={1}
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: colors.foreground,
          }}
        >
          {currentTrack.title}
        </Text>
        <Text
          numberOfLines={1}
          style={{
            fontSize: 12,
            color: colors.muted,
            marginTop: 2,
          }}
        >
          {currentTrack.artist_name}
        </Text>
      </View>

      {/* Play/Pause Button */}
      <Pressable
        onPress={(e) => {
          e.stopPropagation();
          togglePlayPause();
        }}
        style={({ pressed }) => [
          {
            padding: 8,
          },
          pressed && { opacity: 0.6 },
        ]}
      >
        <IconSymbol
          name={isPlaying ? "pause.fill" : "play.fill"}
          size={20}
          color={colors.primary}
        />
      </Pressable>
    </Pressable>
  );
}
