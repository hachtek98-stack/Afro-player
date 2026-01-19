import { ScrollView, View, Text, TextInput, Pressable, FlatList, Alert } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useMusic } from "@/lib/music-context";
import { useColors } from "@/hooks/use-colors";
import { ArtistCard } from "@/components/artist-card";
import { TrackCard } from "@/components/track-card";

/**
 * Studio Screen (Admin)
 *
 * Interface for adding artists and tracks.
 * Two tabs: Artists and Tracks.
 */
export default function StudioScreen() {
  const { artists, tracks, addArtist, addTrack } = useMusic();
  const colors = useColors();

  const [activeTab, setActiveTab] = useState<"artists" | "tracks">("artists");

  // Artist form state
  const [artistName, setArtistName] = useState("");
  const [artistRegion, setArtistRegion] = useState("");
  const [artistImage, setArtistImage] = useState("");

  // Track form state
  const [trackTitle, setTrackTitle] = useState("");
  const [trackAudioUrl, setTrackAudioUrl] = useState("");
  const [trackCoverUrl, setTrackCoverUrl] = useState("");
  const [selectedArtistId, setSelectedArtistId] = useState<string | null>(null);

  const handleAddArtist = () => {
    if (!artistName.trim() || !artistRegion.trim() || !artistImage.trim()) {
      Alert.alert("Erreur", "Veuillez remplir tous les champs");
      return;
    }

    const newArtist = {
      id: `artist-${Date.now()}`,
      name: artistName,
      region: artistRegion,
      profile_image: artistImage,
      genres: [],
    };

    addArtist(newArtist);
    setArtistName("");
    setArtistRegion("");
    setArtistImage("");
    Alert.alert("Succès", "Artiste ajouté avec succès");
  };

  const handleAddTrack = () => {
    if (
      !trackTitle.trim() ||
      !trackAudioUrl.trim() ||
      !trackCoverUrl.trim() ||
      !selectedArtistId
    ) {
      Alert.alert("Erreur", "Veuillez remplir tous les champs");
      return;
    }

    const artist = artists.find((a) => a.id === selectedArtistId);
    if (!artist) {
      Alert.alert("Erreur", "Artiste non trouvé");
      return;
    }

    const newTrack = {
      id: `track-${Date.now()}`,
      title: trackTitle,
      audio_file: trackAudioUrl,
      cover_image: trackCoverUrl,
      artist_ref: selectedArtistId,
      artist_name: artist.name,
      duration: 180, // Default duration
    };

    addTrack(newTrack);
    setTrackTitle("");
    setTrackAudioUrl("");
    setTrackCoverUrl("");
    setSelectedArtistId(null);
    Alert.alert("Succès", "Piste ajoutée avec succès");
  };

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
            Studio
          </Text>

          {/* Tab Buttons */}
          <View style={{ flexDirection: "row", gap: 8 }}>
            <Pressable
              onPress={() => setActiveTab("artists")}
              style={({ pressed }) => [
                {
                  flex: 1,
                  paddingVertical: 10,
                  paddingHorizontal: 12,
                  borderRadius: 8,
                  backgroundColor:
                    activeTab === "artists" ? colors.primary : colors.surface,
                  alignItems: "center",
                },
                pressed && { opacity: 0.8 },
              ]}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color:
                    activeTab === "artists" ? colors.background : colors.foreground,
                }}
              >
                Artistes
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setActiveTab("tracks")}
              style={({ pressed }) => [
                {
                  flex: 1,
                  paddingVertical: 10,
                  paddingHorizontal: 12,
                  borderRadius: 8,
                  backgroundColor:
                    activeTab === "tracks" ? colors.primary : colors.surface,
                  alignItems: "center",
                },
                pressed && { opacity: 0.8 },
              ]}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color:
                    activeTab === "tracks" ? colors.background : colors.foreground,
                }}
              >
                Pistes
              </Text>
            </Pressable>
          </View>
        </View>

        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          {activeTab === "artists" ? (
            <View>
              {/* Add Artist Form */}
              <View
                style={{
                  backgroundColor: colors.surface,
                  borderRadius: 8,
                  padding: 16,
                  marginBottom: 24,
                }}
              >
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: colors.foreground,
                    marginBottom: 12,
                  }}
                >
                  Ajouter un Artiste
                </Text>

                <TextInput
                  placeholder="Nom de l'artiste"
                  placeholderTextColor={colors.muted}
                  value={artistName}
                  onChangeText={setArtistName}
                  style={{
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                    borderWidth: 1,
                    borderRadius: 6,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    fontSize: 14,
                    color: colors.foreground,
                    marginBottom: 12,
                  }}
                />

                <TextInput
                  placeholder="Région (ex: Djibouti City)"
                  placeholderTextColor={colors.muted}
                  value={artistRegion}
                  onChangeText={setArtistRegion}
                  style={{
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                    borderWidth: 1,
                    borderRadius: 6,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    fontSize: 14,
                    color: colors.foreground,
                    marginBottom: 12,
                  }}
                />

                <TextInput
                  placeholder="URL de l'image de profil"
                  placeholderTextColor={colors.muted}
                  value={artistImage}
                  onChangeText={setArtistImage}
                  style={{
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                    borderWidth: 1,
                    borderRadius: 6,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    fontSize: 14,
                    color: colors.foreground,
                    marginBottom: 12,
                  }}
                />

                <Pressable
                  onPress={handleAddArtist}
                  style={({ pressed }) => [
                    {
                      backgroundColor: colors.primary,
                      paddingVertical: 12,
                      borderRadius: 6,
                      alignItems: "center",
                    },
                    pressed && { opacity: 0.8 },
                  ]}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "600",
                      color: colors.background,
                    }}
                  >
                    Ajouter Artiste
                  </Text>
                </Pressable>
              </View>

              {/* Artists List */}
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: colors.foreground,
                  marginBottom: 12,
                }}
              >
                Artistes ({artists.length})
              </Text>
              <View style={{ gap: 8, marginBottom: 16 }}>
                {artists.map((artist) => (
                  <ArtistCard
                    key={artist.id}
                    artist={artist}
                    variant="vertical"
                  />
                ))}
              </View>
            </View>
          ) : (
            <View>
              {/* Add Track Form */}
              <View
                style={{
                  backgroundColor: colors.surface,
                  borderRadius: 8,
                  padding: 16,
                  marginBottom: 24,
                }}
              >
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: colors.foreground,
                    marginBottom: 12,
                  }}
                >
                  Ajouter une Piste
                </Text>

                <TextInput
                  placeholder="Titre de la piste"
                  placeholderTextColor={colors.muted}
                  value={trackTitle}
                  onChangeText={setTrackTitle}
                  style={{
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                    borderWidth: 1,
                    borderRadius: 6,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    fontSize: 14,
                    color: colors.foreground,
                    marginBottom: 12,
                  }}
                />

                <TextInput
                  placeholder="URL du fichier audio (MP3)"
                  placeholderTextColor={colors.muted}
                  value={trackAudioUrl}
                  onChangeText={setTrackAudioUrl}
                  style={{
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                    borderWidth: 1,
                    borderRadius: 6,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    fontSize: 14,
                    color: colors.foreground,
                    marginBottom: 12,
                  }}
                />

                <TextInput
                  placeholder="URL de la pochette"
                  placeholderTextColor={colors.muted}
                  value={trackCoverUrl}
                  onChangeText={setTrackCoverUrl}
                  style={{
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                    borderWidth: 1,
                    borderRadius: 6,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    fontSize: 14,
                    color: colors.foreground,
                    marginBottom: 12,
                  }}
                />

                {/* Artist Select */}
                <Text
                  style={{
                    fontSize: 12,
                    color: colors.muted,
                    marginBottom: 8,
                  }}
                >
                  Sélectionner un Artiste
                </Text>
                <FlatList
                  data={artists}
                  scrollEnabled={false}
                  renderItem={({ item }) => (
                    <Pressable
                      onPress={() => setSelectedArtistId(item.id)}
                      style={({ pressed }) => [
                        {
                          paddingHorizontal: 12,
                          paddingVertical: 10,
                          borderRadius: 6,
                          backgroundColor:
                            selectedArtistId === item.id
                              ? colors.primary
                              : colors.background,
                          marginBottom: 8,
                        },
                        pressed && { opacity: 0.8 },
                      ]}
                    >
                      <Text
                        style={{
                          fontSize: 14,
                          color:
                            selectedArtistId === item.id
                              ? colors.background
                              : colors.foreground,
                        }}
                      >
                        {item.name}
                      </Text>
                    </Pressable>
                  )}
                  keyExtractor={(item) => item.id}
                />

                <Pressable
                  onPress={handleAddTrack}
                  style={({ pressed }) => [
                    {
                      backgroundColor: colors.primary,
                      paddingVertical: 12,
                      borderRadius: 6,
                      alignItems: "center",
                      marginTop: 12,
                    },
                    pressed && { opacity: 0.8 },
                  ]}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "600",
                      color: colors.background,
                    }}
                  >
                    Ajouter Piste
                  </Text>
                </Pressable>
              </View>

              {/* Tracks List */}
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: colors.foreground,
                  marginBottom: 12,
                }}
              >
                Pistes ({tracks.length})
              </Text>
              <View style={{ gap: 8, marginBottom: 16 }}>
                {tracks.map((track) => (
                  <TrackCard
                    key={track.id}
                    track={track}
                    onPress={() => {}}
                  />
                ))}
              </View>
            </View>
          )}
        </ScrollView>
      </ScreenContainer>
    </View>
  );
}
