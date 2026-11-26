import { Colors, Radius, Spacing } from "@/constants/theme";
import { IconName } from "@/data/services";
import { useTheme } from "@/hooks/use-theme";
import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, StyleProp, StyleSheet, TouchableOpacity, View, ViewStyle } from "react-native";
import { ThemedText } from "./themed-text";

type Variant = "primary" | "secondary" | "light" | "soft" | "danger";

type Props = {
  title: string;
  onPress: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  icon?: IconName;
  iconLeft?: IconName;
  small?: boolean;
  style?: StyleProp<ViewStyle>;
};

export default function Button({
  title,
  onPress,
  variant = "primary",
  loading = false,
  disabled = false,
  icon,
  iconLeft,
  small = false,
  style,
}: Props) {
  const theme = useTheme();

  const palette = {
    primary: { bg: theme.cta, fg: theme.ctaText, border: "transparent" },
    /** White button for use on blue hero surfaces. */
    light: { bg: "#FFFFFF", fg: Colors.palette.blue700, border: "transparent" },
    soft: { bg: theme.accentSurface, fg: theme.accentText, border: "transparent" },
    secondary: { bg: "transparent", fg: theme.text, border: theme.line },
    danger: { bg: "transparent", fg: theme.danger, border: theme.line },
  }[variant];

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: disabled || loading }}
      style={[
        styles.base,
        small && styles.small,
        { backgroundColor: palette.bg, borderColor: palette.border, opacity: disabled ? 0.45 : 1 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={palette.fg} />
      ) : (
        <View style={styles.row}>
          {iconLeft && <Ionicons name={iconLeft} size={small ? 16 : 20} color={palette.fg} style={{ marginRight: Spacing.two }} />}
          <ThemedText style={{ color: palette.fg, fontSize: small ? 14 : 16, fontWeight: "700" }}>{title}</ThemedText>
          {icon && <Ionicons name={icon} size={small ? 16 : 20} color={palette.fg} style={{ marginLeft: Spacing.two }} />}
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 54,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.four,
  },
  small: { height: 40, paddingHorizontal: Spacing.three, borderRadius: Radius.sm + 2 },
  row: { flexDirection: "row", alignItems: "center" },
});
