import React from "react";
import { View, Text, Pressable, Image } from "react-native";
import { Track } from "@/lib/music-context";
import { useColors } from "@/hooks/use-colors";
import { IconSymbol } from "@/components/ui/icon-symbol";

interface TrackCardProps {
  track: Track;
  onPress: (track: Track) => void;
  onLikePress?: (trackId: string) => void;
  isLiked?: boolean;
  showLikeButton?: boolean;
}

/**
 * TrackCard Component
 *
 * Displays a track with cover image, title, artist, and duration.
 * Optionally shows a like/unlike button.
 */
export function TrackCard({
  track,
  onPress,
  onLikePress,
  isLiked = false,
  showLikeButton = false,
}: TrackCardProps) {
  const colors = useColors();

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <Pressable
      onPress={() => onPress(track)}
      style={({ pressed }) => [
        {
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderRadius: 8,
          backgroundColor: colors.surface,
          marginBottom: 8,
        },
        pressed && { opacity: 0.7 },
      ]}
    >
      {/* Cover Image */}
      <Image
        source={{ uri: track.cover_image }}
        style={{
          width: 56,
          height: 56,
          borderRadius: 4,
          backgroundColor: colors.border,
        }}
      />

      {/* Title, Artist, Duration */}
      <View style={{ flex: 1 }}>
        <Text
          numberOfLines={1}
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: colors.foreground,
          }}
        >
          {track.title}
        </Text>
        <Text
          numberOfLines={1}
          style={{
            fontSize: 12,
            color: colors.muted,
            marginTop: 4,
          }}
        >
          {track.artist_name}
        </Text>
      </View>

      {/* Duration or Like Button */}
      {showLikeButton && onLikePress ? (
        <Pressable
          onPress={(e) => {
            e.stopPropagation();
            onLikePress(track.id);
          }}
          style={({ pressed }) => [
            { padding: 8 },
            pressed && { opacity: 0.6 },
          ]}
        >
          <IconSymbol
            name={isLiked ? "heart.fill" : "heart"}
            size={20}
            color={isLiked ? colors.error : colors.muted}
          />
        </Pressable>
      ) : (
        <Text
          style={{
            fontSize: 12,
            color: colors.muted,
            minWidth: 40,
            textAlign: "right",
          }}
        >
          {formatDuration(track.duration)}
        </Text>
      )}
    </Pressable>
  );
}
