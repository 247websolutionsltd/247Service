import { Colors, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Ionicons } from "@expo/vector-icons";
import { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StatusBar, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Logo } from "./brand";
import { RoundButton } from "./header";
import { ThemedText } from "./themed-text";
import { HeroDecor } from "./ui";

const floaters = [
  { icon: "flash", color: "#E8A100", left: 0.62, top: 0.16, size: 40, rotate: "-8deg" },
  { icon: "water", color: "#1F7AE0", left: 0.8, top: 0.44, size: 46, rotate: "6deg" },
  { icon: "snow", color: "#2F6BFF", left: 0.55, top: 0.68, size: 36, rotate: "-4deg" },
] as const;

/**
 * Shared frame for every sign-in style screen: a blue banner with curved lower corners, service
 * icons floating in its corner and the headline, with the form sitting on the page below it.
 */
export default function AuthShell({
  title,
  subtitle,
  onBack,
  hero,
  children,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  /** Taller banner with floating service icons (sign-in). */
  hero?: boolean;
  children: ReactNode;
}) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const height = hero ? 300 : undefined;

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          alwaysBounceVertical={false}
          overScrollMode="never"
        >
          <View
            style={{
              backgroundColor: Colors.hero,
              minHeight: height,
              paddingTop: insets.top + Spacing.three,
              paddingHorizontal: Spacing.four,
              paddingBottom: Spacing.four + 8,
              borderBottomLeftRadius: 40,
              borderBottomRightRadius: 40,
              overflow: "hidden",
              justifyContent: "space-between",
            }}
          >
            <HeroDecor />
            {hero &&
              floaters.map((f) => (
                <View
                  key={f.icon}
                  pointerEvents="none"
                  style={{
                    position: "absolute",
                    left: `${f.left * 100}%`,
                    top: `${f.top * 100}%`,
                    width: f.size + 18,
                    height: f.size + 18,
                    borderRadius: Radius.md,
                    backgroundColor: "rgba(255,255,255,0.95)",
                    alignItems: "center",
                    justifyContent: "center",
                    transform: [{ rotate: f.rotate }],
                  }}
                >
                  <Ionicons name={f.icon} size={f.size * 0.6} color={f.color} />
                </View>
              ))}

            <View style={{ flexDirection: "row", alignItems: "center", minHeight: 44 }}>
              {onBack ? <RoundButton icon="arrow-back" onHero onPress={onBack} label="Go back" /> : <Logo light />}
            </View>
            <View style={{ marginTop: hero ? Spacing.five : Spacing.four, maxWidth: hero ? "62%" : "100%" }}>
              <ThemedText type={hero ? "display" : "title"} style={{ color: "#FFF" }}>
                {title}
              </ThemedText>
              {subtitle ? <ThemedText style={{ color: Colors.heroMuted, marginTop: Spacing.two }}>{subtitle}</ThemedText> : null}
            </View>
          </View>

          <View
            style={{
              flexGrow: 1,
              paddingHorizontal: Spacing.four,
              paddingTop: Spacing.four,
              paddingBottom: insets.bottom + Spacing.four,
            }}
          >
            {children}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
