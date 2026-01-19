import React from "react";
import { View, Text, Pressable, Image } from "react-native";
import { Artist } from "@/lib/music-context";
import { useColors } from "@/hooks/use-colors";

interface ArtistCardProps {
  artist: Artist;
  onPress?: (artist: Artist) => void;
  variant?: "horizontal" | "vertical";
}

/**
 * ArtistCard Component
 *
 * Displays an artist with profile image, name, and region.
 * Can be displayed horizontally (for carousel) or vertically.
 */
export function ArtistCard({
  artist,
  onPress,
  variant = "horizontal",
}: ArtistCardProps) {
  const colors = useColors();

  if (variant === "horizontal") {
    return (
      <Pressable
        onPress={() => onPress?.(artist)}
        style={({ pressed }) => [
          {
            alignItems: "center",
            gap: 8,
            paddingHorizontal: 12,
          },
          pressed && { opacity: 0.7 },
        ]}
      >
        <Image
          source={{ uri: artist.profile_image }}
          style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            backgroundColor: colors.border,
          }}
        />
        <Text
          numberOfLines={1}
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: colors.foreground,
            textAlign: "center",
          }}
        >
          {artist.name}
        </Text>
        <Text
          numberOfLines={1}
          style={{
            fontSize: 12,
            color: colors.muted,
            textAlign: "center",
          }}
        >
          {artist.region}
        </Text>
      </Pressable>
    );
  }

  // Vertical variant
  return (
    <Pressable
      onPress={() => onPress?.(artist)}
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
      <Image
        source={{ uri: artist.profile_image }}
        style={{
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: colors.border,
        }}
      />
      <View style={{ flex: 1 }}>
        <Text
          numberOfLines={1}
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: colors.foreground,
          }}
        >
          {artist.name}
        </Text>
        <Text
          numberOfLines={1}
          style={{
            fontSize: 12,
            color: colors.muted,
            marginTop: 4,
          }}
        >
          {artist.region}
        </Text>
      </View>
    </Pressable>
  );
}
