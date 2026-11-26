import { useTheme } from "@/hooks/use-theme";
import { View } from "react-native";

export default function Paginator({ count, currentIndex }: { count: number; currentIndex: number }) {
  const theme = useTheme();
  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      {Array.from({ length: count }).map((_, i) => (
        <View
          key={i}
          style={{
            height: 6,
            width: currentIndex === i ? 26 : 6,
            borderRadius: 3,
            marginRight: 6,
            backgroundColor: currentIndex === i ? theme.accent : theme.controlOff,
          }}
        />
      ))}
    </View>
  );
}
