import { ScrollView, View, Text, TextInput } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useMusic } from "@/lib/music-context";
import { useColors } from "@/hooks/use-colors";
import { TrackCard } from "@/components/track-card";
import { ArtistCard } from "@/components/artist-card";
import { MiniPlayer } from "@/components/mini-player";
import { FullScreenPlayer } from "@/components/full-screen-player";

/**
 * Search Screen
 *
 * Real-time search filtering for tracks and artists.
 */
export default function SearchScreen() {
  const { searchTracks, artists, playTrack, currentTrack } = useMusic();
  const colors = useColors();
  const [query, setQuery] = useState("");
  const [playerVisible, setPlayerVisible] = useState(false);

  const results = query.trim() ? searchTracks(query) : [];
  const artistResults = query.trim()
    ? artists.filter(
        (a) =>
          a.name.toLowerCase().includes(query.toLowerCase()) ||
          a.region.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScreenContainer className="pb-0">
        <View style={{ marginBottom: 16 }}>
          <Text
            style={{
              fontSize: 28,
              fontWeight: "bold",
              color: colors.foreground,
              marginBottom: 16,
            }}
          >
            Recherche
          </Text>

          {/* Search Input */}
          <TextInput
            placeholder="Rechercher une piste ou un artiste..."
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={setQuery}
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderWidth: 1,
              borderRadius: 8,
              paddingHorizontal: 12,
              paddingVertical: 10,
              fontSize: 14,
              color: colors.foreground,
            }}
          />
        </View>

        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          {query.trim() === "" ? (
            <View style={{ alignItems: "center", paddingVertical: 48 }}>
              <Text
                style={{
                  fontSize: 16,
                  color: colors.muted,
                }}
              >
                Entrez un terme de recherche
              </Text>
            </View>
          ) : results.length === 0 && artistResults.length === 0 ? (
            <View style={{ alignItems: "center", paddingVertical: 48 }}>
              <Text
                style={{
                  fontSize: 16,
                  color: colors.muted,
                }}
              >
                Aucun résultat trouvé
              </Text>
            </View>
          ) : (
            <>
              {/* Artists Results */}
              {artistResults.length > 0 && (
                <View style={{ marginBottom: 24 }}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "600",
                      color: colors.foreground,
                      marginBottom: 12,
                    }}
                  >
                    Artistes
                  </Text>
                  <View style={{ gap: 8 }}>
                    {artistResults.map((artist) => (
                      <ArtistCard
                        key={artist.id}
                        artist={artist}
                        variant="vertical"
                      />
                    ))}
                  </View>
                </View>
              )}

              {/* Tracks Results */}
              {results.length > 0 && (
                <View>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "600",
                      color: colors.foreground,
                      marginBottom: 12,
                    }}
                  >
                    Pistes
                  </Text>
                  <View style={{ gap: 8 }}>
                    {results.map((track) => (
                      <TrackCard
                        key={track.id}
                        track={track}
                        onPress={playTrack}
                      />
                    ))}
                  </View>
                </View>
              )}

              {/* Spacer */}
              <View style={{ height: 16 }} />
            </>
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
