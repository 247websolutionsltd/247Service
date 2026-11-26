import { Radius, Shadow, Spacing } from "@/constants/theme";
import { IconName } from "@/data/services";
import { useAppTheme } from "@/context/PageContext";
import { useTheme } from "@/hooks/use-theme";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { ReactNode } from "react";
import { TouchableOpacity, View } from "react-native";
import { ThemedText } from "./themed-text";

export function RoundButton({
  icon,
  onPress,
  label,
  onHero = false,
  dot = false,
  active = false,
}: {
  icon: IconName;
  onPress?: () => void;
  label?: string;
  onHero?: boolean;
  dot?: boolean;
  /** Tints the icon (used for a saved heart). */
  active?: boolean;
}) {
  const theme = useTheme();
  const { themeMode } = useAppTheme();
  return (
    <TouchableOpacity
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label ?? icon}
      style={{
        width: 44,
        height: 44,
        borderRadius: Radius.md,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: onHero ? "rgba(255,255,255,0.18)" : theme.card,
        borderWidth: onHero || themeMode === "light" ? 0 : 1,
        borderColor: theme.line,
        ...(onHero || themeMode === "dark" ? {} : Shadow.card),
      }}
    >
      <Ionicons name={icon} size={20} color={onHero ? "#FFF" : active ? theme.danger : theme.text} />
      {dot && (
        <View
          style={{
            position: "absolute",
            top: 10,
            right: 11,
            width: 9,
            height: 9,
            borderRadius: 5,
            backgroundColor: theme.danger,
            borderWidth: 1.5,
            borderColor: onHero ? "#1F55E0" : theme.card,
          }}
        />
      )}
    </TouchableOpacity>
  );
}

/** Standard screen header: back button, left-aligned title, optional right slot. */
export default function Header({
  title,
  right,
  back = true,
  onBack,
}: {
  title?: string;
  right?: ReactNode;
  back?: boolean;
  onBack?: () => void;
}) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: Spacing.three,
        paddingVertical: Spacing.two,
        minHeight: 64,
        gap: Spacing.three,
      }}
    >
      {back && <RoundButton icon="arrow-back" label="Go back" onPress={onBack ?? (() => router.back())} />}
      <ThemedText type="big" numberOfLines={1} style={{ flex: 1 }}>
        {title}
      </ThemedText>
      {right ? <View style={{ alignItems: "flex-end" }}>{right}</View> : null}
    </View>
  );
}
