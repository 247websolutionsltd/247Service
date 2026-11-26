import { Colors, Radius } from "@/constants/theme";
import { initials } from "@/lib/format";
import { View } from "react-native";
import { ThemedText } from "./themed-text";

/** Initials in a rounded square. Pass `tint`/`color` to match a service category. */
export default function Avatar({
  name,
  size = 46,
  onHero = false,
  tint,
  color,
  round = false,
}: {
  name: string;
  size?: number;
  onHero?: boolean;
  tint?: string;
  color?: string;
  round?: boolean;
}) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: round ? size / 2 : Math.min(Radius.lg, size * 0.3),
        backgroundColor: tint ?? (onHero ? Colors.heroChip : Colors.palette.blue100),
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <ThemedText style={{ color: color ?? (onHero ? "#FFF" : Colors.palette.blue700), fontWeight: "800", fontSize: size * 0.36 }}>
        {initials(name)}
      </ThemedText>
    </View>
  );
}
