import { ScrollView, View, Text, Pressable } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useThemeContext } from "@/lib/theme-provider";
import { IconSymbol } from "@/components/ui/icon-symbol";

/**
 * Profile Screen
 *
 * User profile and settings.
 * - Display user info
 * - Dark/Light mode toggle
 * - Logout button
 */
export default function ProfileScreen() {
  const colors = useColors();
  const colorScheme = useColorScheme();
  const { setColorScheme } = useThemeContext();

  const toggleTheme = () => {
    setColorScheme(colorScheme === "dark" ? "light" : "dark");
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScreenContainer>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          {/* Header */}
          <View style={{ marginBottom: 32 }}>
            <Text
              style={{
                fontSize: 28,
                fontWeight: "bold",
                color: colors.foreground,
                marginBottom: 8,
              }}
            >
              Profil
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: colors.muted,
              }}
            >
              Gérez vos paramètres
            </Text>
          </View>

          {/* User Info Card */}
          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: 12,
              padding: 16,
              marginBottom: 24,
            }}
          >
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                backgroundColor: colors.primary,
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <IconSymbol
                name="person.fill"
                size={32}
                color={colors.background}
              />
            </View>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: colors.foreground,
                marginBottom: 4,
              }}
            >
              Utilisateur Djibouti Stream
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: colors.muted,
              }}
            >
              user@djibouti-stream.local
            </Text>
          </View>

          {/* Settings */}
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: colors.foreground,
              marginBottom: 12,
            }}
          >
            Paramètres
          </Text>

          {/* Dark Mode Toggle */}
          <Pressable
            onPress={toggleTheme}
            style={({ pressed }) => [
              {
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: colors.surface,
                borderRadius: 8,
                paddingHorizontal: 16,
                paddingVertical: 12,
                marginBottom: 8,
              },
              pressed && { opacity: 0.7 },
            ]}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
              <IconSymbol
                name={colorScheme === "dark" ? "moon.fill" : "sun.max.fill"}
                size={20}
                color={colors.primary}
              />
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "500",
                  color: colors.foreground,
                }}
              >
                Mode {colorScheme === "dark" ? "Sombre" : "Clair"}
              </Text>
            </View>
            <View
              style={{
                width: 44,
                height: 24,
                borderRadius: 12,
                backgroundColor:
                  colorScheme === "dark" ? colors.primary : colors.border,
                justifyContent: "center",
                paddingHorizontal: 2,
              }}
            >
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: colors.background,
                  marginLeft: colorScheme === "dark" ? 22 : 0,
                }}
              />
            </View>
          </Pressable>

          {/* About */}
          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: 8,
              paddingHorizontal: 16,
              paddingVertical: 12,
              marginTop: 24,
            }}
          >
            <Text
              style={{
                fontSize: 14,
                fontWeight: "500",
                color: colors.foreground,
                marginBottom: 8,
              }}
            >
              À Propos
            </Text>
            <Text
              style={{
                fontSize: 12,
                color: colors.muted,
                lineHeight: 18,
              }}
            >
              Djibouti Stream est une plateforme de streaming pour la musique régionale et les artistes indépendants.
            </Text>
            <Text
              style={{
                fontSize: 12,
                color: colors.muted,
                marginTop: 8,
              }}
            >
              Version 1.0.0
            </Text>
          </View>

          {/* Spacer */}
          <View style={{ flex: 1 }} />

          {/* Logout Button */}
          <Pressable
            style={({ pressed }) => [
              {
                backgroundColor: colors.error,
                paddingVertical: 12,
                borderRadius: 8,
                alignItems: "center",
                marginTop: 24,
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
              Déconnexion
            </Text>
          </Pressable>
        </ScrollView>
      </ScreenContainer>
    </View>
  );
}
