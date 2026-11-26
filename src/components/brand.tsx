import { Brand } from "@/constants/brand";
import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";
import { ThemedText } from "./themed-text";

/** Wrench-in-a-house mark: a rounded square with a spanner and a small sun-coloured spark. */
export function LogoMark({ size = 40, tone = "solid" }: { size?: number; tone?: "solid" | "onBlue" }) {
  const onBlue = tone === "onBlue";
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.3,
        backgroundColor: onBlue ? "#FFFFFF" : Colors.primary,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Ionicons name="construct" size={size * 0.54} color={onBlue ? Colors.palette.blue600 : "#FFFFFF"} />
      <View
        style={{
          position: "absolute",
          top: size * 0.1,
          right: size * 0.1,
          width: size * 0.2,
          height: size * 0.2,
          borderRadius: size * 0.1,
          backgroundColor: Colors.sun,
        }}
      />
    </View>
  );
}

export function Logo({ size = 40, showName = true, light = false }: { size?: number; showName?: boolean; light?: boolean }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <LogoMark size={size} tone={light ? "onBlue" : "solid"} />
      {showName && (
        <ThemedText
          style={{
            marginLeft: size * 0.28,
            fontSize: size * 0.58,
            lineHeight: size * 0.76,
            fontWeight: "800",
            letterSpacing: -0.4,
            color: light ? "#FFFFFF" : undefined,
          }}
        >
          {Brand.name}
        </ThemedText>
      )}
    </View>
  );
}
