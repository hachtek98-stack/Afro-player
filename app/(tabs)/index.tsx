import { ScrollView, View, Text, FlatList } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useMusic } from "@/lib/music-context";
import { useColors } from "@/hooks/use-colors";
import { ArtistCard } from "@/components/artist-card";
import { TrackCard } from "@/components/track-card";
import { MiniPlayer } from "@/components/mini-player";
import { FullScreenPlayer } from "@/components/full-screen-player";

/**
 * Home Screen
 *
 * Displays:
 * - Horizontal carousel of artists
 * - Vertical list of latest tracks (Nouveautés)
 */
export default function HomeScreen() {
  const { artists, tracks, playTrack, currentTrack } = useMusic();
  const colors = useColors();
  const [playerVisible, setPlayerVisible] = useState(false);

  // Sort tracks by ID (newest first) - in a real app, would use createdAt timestamp
  const latestTracks = [...tracks].reverse().slice(0, 10);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScreenContainer className="pb-0">
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          {/* Header */}
          <View style={{ paddingBottom: 24 }}>
            <Text
              style={{
                fontSize: 28,
                fontWeight: "bold",
                color: colors.foreground,
                marginBottom: 8,
              }}
            >
              Djibouti Stream
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: colors.muted,
              }}
            >
              Découvrez la musique régionale
            </Text>
          </View>

          {/* Artists Carousel */}
          <View style={{ marginBottom: 32 }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: colors.foreground,
                marginBottom: 16,
              }}
            >
              Artistes
            </Text>
            <FlatList
              data={artists}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingRight: 16 }}
              renderItem={({ item }) => (
                <ArtistCard artist={item} variant="horizontal" />
              )}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          </View>

          {/* Latest Tracks */}
          <View>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: colors.foreground,
                marginBottom: 16,
              }}
            >
              Nouveautés
            </Text>
            <View style={{ gap: 8 }}>
              {latestTracks.map((track) => (
                <TrackCard
                  key={track.id}
                  track={track}
                  onPress={playTrack}
                />
              ))}
            </View>
          </View>

          {/* Spacer for tab bar */}
          <View style={{ height: 16 }} />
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
