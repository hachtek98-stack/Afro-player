import React from "react";
import { View, Text, Pressable, Image, ScrollView, Modal } from "react-native";
import { useMusic } from "@/lib/music-context";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { ScreenContainer } from "@/components/screen-container";

interface FullScreenPlayerProps {
  visible: boolean;
  onClose: () => void;
}

/**
 * FullScreenPlayer Component
 *
 * Modal overlay with large cover art, seek bar, and full playback controls.
 * Displays current time, duration, and like/unlike button.
 */
export function FullScreenPlayer({ visible, onClose }: FullScreenPlayerProps) {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    playTrack,
    pauseTrack,
    likeTrack,
    unlikeTrack,
    isTrackLiked,
    tracks,
  } = useMusic();
  const colors = useColors();

  if (!currentTrack) return null;

  const isLiked = isTrackLiked(currentTrack.id);
  const currentIndex = tracks.findIndex((t) => t.id === currentTrack.id);
  const canSkipPrev = currentIndex > 0;
  const canSkipNext = currentIndex < tracks.length - 1;

  const handleSkipPrev = () => {
    if (canSkipPrev) {
      playTrack(tracks[currentIndex - 1]);
    }
  };

  const handleSkipNext = () => {
    if (canSkipNext) {
      playTrack(tracks[currentIndex + 1]);
    }
  };

  const handleToggleLike = () => {
    if (isLiked) {
      unlikeTrack(currentTrack.id);
    } else {
      likeTrack(currentTrack.id);
    }
  };

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={false}
      onRequestClose={onClose}
    >
      <ScreenContainer
        containerClassName={`bg-background`}
        className="justify-between"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            {/* Close Button */}
            <View
              style={{
                width: "100%",
                paddingHorizontal: 16,
                paddingVertical: 12,
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Pressable
                onPress={onClose}
                style={({ pressed }) => [
                  { padding: 8 },
                  pressed && { opacity: 0.6 },
                ]}
              >
                <IconSymbol name="chevron.right" size={24} color={colors.foreground} />
              </Pressable>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color: colors.muted,
                }}
              >
                En cours de lecture
              </Text>
              <View style={{ width: 40 }} />
            </View>

            {/* Cover Art */}
            <Image
              source={{ uri: currentTrack.cover_image }}
              style={{
                width: 280,
                height: 280,
                borderRadius: 16,
                marginVertical: 32,
                backgroundColor: colors.border,
              }}
            />

            {/* Title & Artist */}
            <View style={{ width: "100%", paddingHorizontal: 24, marginBottom: 32 }}>
              <Text
                style={{
                  fontSize: 24,
                  fontWeight: "bold",
                  color: colors.foreground,
                  textAlign: "center",
                }}
              >
                {currentTrack.title}
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  color: colors.muted,
                  textAlign: "center",
                  marginTop: 8,
                }}
              >
                {currentTrack.artist_name}
              </Text>
            </View>

            {/* Seek Bar */}
            <View style={{ width: "100%", paddingHorizontal: 24, marginBottom: 16 }}>
              {/* Progress Bar */}
              <View
                style={{
                  height: 4,
                  backgroundColor: colors.border,
                  borderRadius: 2,
                  overflow: "hidden",
                  marginBottom: 12,
                }}
              >
                <View
                  style={{
                    height: "100%",
                    width: `${progress}%`,
                    backgroundColor: colors.primary,
                  }}
                />
              </View>

              {/* Time Display */}
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    color: colors.muted,
                  }}
                >
                  {formatTime(currentTime)}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: colors.muted,
                  }}
                >
                  {formatTime(duration)}
                </Text>
              </View>
            </View>

            {/* Controls */}
            <View
              style={{
                width: "100%",
                paddingHorizontal: 24,
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                gap: 24,
                marginBottom: 32,
              }}
            >
              {/* Skip Prev */}
              <Pressable
                onPress={handleSkipPrev}
                disabled={!canSkipPrev}
                style={({ pressed }) => [
                  { padding: 12 },
                  pressed && { opacity: 0.6 },
                  !canSkipPrev && { opacity: 0.3 },
                ]}
              >
                <IconSymbol
                  name="backward.fill"
                  size={28}
                  color={colors.foreground}
                />
              </Pressable>

              {/* Play/Pause */}
              <Pressable
                onPress={() => {
                  if (isPlaying) {
                    pauseTrack();
                  } else {
                    playTrack(currentTrack);
                  }
                }}
                style={({ pressed }) => [
                  {
                    width: 64,
                    height: 64,
                    borderRadius: 32,
                    backgroundColor: colors.primary,
                    justifyContent: "center",
                    alignItems: "center",
                  },
                  pressed && { transform: [{ scale: 0.95 }] },
                ]}
              >
                <IconSymbol
                  name={isPlaying ? "pause.fill" : "play.fill"}
                  size={32}
                  color={colors.background}
                />
              </Pressable>

              {/* Skip Next */}
              <Pressable
                onPress={handleSkipNext}
                disabled={!canSkipNext}
                style={({ pressed }) => [
                  { padding: 12 },
                  pressed && { opacity: 0.6 },
                  !canSkipNext && { opacity: 0.3 },
                ]}
              >
                <IconSymbol
                  name="forward.fill"
                  size={28}
                  color={colors.foreground}
                />
              </Pressable>
            </View>

            {/* Like Button */}
            <Pressable
              onPress={handleToggleLike}
              style={({ pressed }) => [
                { padding: 12 },
                pressed && { opacity: 0.6 },
              ]}
            >
              <IconSymbol
                name={isLiked ? "heart.fill" : "heart"}
                size={28}
                color={isLiked ? colors.error : colors.foreground}
              />
            </Pressable>
          </View>
        </ScrollView>
      </ScreenContainer>
    </Modal>
  );
}
