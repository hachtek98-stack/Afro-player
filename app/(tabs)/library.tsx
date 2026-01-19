import { ScrollView, View, Text } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useMusic } from "@/lib/music-context";
import { useColors } from "@/hooks/use-colors";
import { TrackCard } from "@/components/track-card";
import { MiniPlayer } from "@/components/mini-player";
import { FullScreenPlayer } from "@/components/full-screen-player";

/**
 * Library Screen
 *
 * Displays user's liked/favorite tracks.
 */
export default function LibraryScreen() {
  const { getFavoriteTracks, playTrack, unlikeTrack, currentTrack } = useMusic();
  const colors = useColors();
  const [playerVisible, setPlayerVisible] = useState(false);

  const favoriteTracks = getFavoriteTracks();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScreenContainer className="pb-0">
        <View style={{ marginBottom: 16 }}>
          <Text
            style={{
              fontSize: 28,
              fontWeight: "bold",
              color: colors.foreground,
              marginBottom: 8,
            }}
          >
            Bibliothèque
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: colors.muted,
            }}
          >
            {favoriteTracks.length} piste{favoriteTracks.length !== 1 ? "s" : ""} favorite
            {favoriteTracks.length !== 1 ? "s" : ""}
          </Text>
        </View>

        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          {favoriteTracks.length === 0 ? (
            <View style={{ alignItems: "center", paddingVertical: 48 }}>
              <Text
                style={{
                  fontSize: 16,
                  color: colors.muted,
                  textAlign: "center",
                }}
              >
                Aucune piste favorite pour le moment.{"\n"}Ajoutez des pistes en appuyant sur le cœur.
              </Text>
            </View>
          ) : (
            <View style={{ gap: 8 }}>
              {favoriteTracks.map((track) => (
                <TrackCard
                  key={track.id}
                  track={track}
                  onPress={playTrack}
                  onLikePress={unlikeTrack}
                  isLiked={true}
                  showLikeButton={true}
                />
              ))}
              {/* Spacer */}
              <View style={{ height: 16 }} />
            </View>
          )}
        </ScrollView>
      </ScreenContainer>

      {/* Mini Player */}
      {currentTrack && (
        <MiniPlayer onPress={() => setPlayerVisible(true)} />
      )}

      {/* Full Screen Player Modal */}
      <FullScreenPlayer
        visible={playerVisible}
        onClose={() => setPlayerVisible(false)}
      />
    </View>
  );
}
