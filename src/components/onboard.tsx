import { Colors, Radius, Shadow, Spacing } from "@/constants/theme";
import { Slide } from "@/data/onboardData";
import { useTheme } from "@/hooks/use-theme";
import { Ionicons } from "@expo/vector-icons";
import { Dimensions, View } from "react-native";
import { ThemedText } from "./themed-text";
import { HeroDecor } from "./ui";

const { width } = Dimensions.get("window");
const B = Colors.palette;

const sheet = { backgroundColor: "#FFFFFF", borderRadius: Radius.lg, ...Shadow.lifted } as const;

function Illustration({ kind }: { kind: Slide["kind"] }) {
  return (
    <View style={{ height: 330, backgroundColor: Colors.hero, borderBottomLeftRadius: 44, borderBottomRightRadius: 44, overflow: "hidden", alignItems: "center", justifyContent: "flex-end", paddingBottom: 34 }}>
      <HeroDecor />

      {kind === "find" && (
        <View style={{ width: width - 64, gap: Spacing.three }}>
          <View style={[sheet, { flexDirection: "row", alignItems: "center", paddingHorizontal: Spacing.three, height: 52 }]}>
            <Ionicons name="search" size={18} color={B.blue600} />
            <ThemedText type="small" style={{ color: "#5B6B8C", marginLeft: Spacing.two }}>Search plumber, AC repair…</ThemedText>
          </View>
          <View style={{ flexDirection: "row", gap: Spacing.two }}>
            {([["flash", "#FFF3D1", "#E8A100"], ["water", "#DCEBFF", "#1F7AE0"], ["snow", "#E1EAFF", "#2F6BFF"], ["color-palette", "#FFE0F2", "#D6409F"]] as const).map(([icon, bg, fg]) => (
              <View key={icon} style={[sheet, { flex: 1, height: 58, alignItems: "center", justifyContent: "center" }]}>
                <View style={{ width: 34, height: 34, borderRadius: 11, backgroundColor: bg, alignItems: "center", justifyContent: "center" }}>
                  <Ionicons name={icon} size={18} color={fg} />
                </View>
              </View>
            ))}
          </View>
          <View style={[sheet, { flexDirection: "row", alignItems: "center", padding: Spacing.three }]}>
            <View style={{ width: 42, height: 42, borderRadius: 13, backgroundColor: B.blue100, alignItems: "center", justifyContent: "center" }}>
              <ThemedText style={{ color: B.blue700, fontWeight: "800" }}>EO</ThemedText>
            </View>
            <View style={{ flex: 1, marginLeft: Spacing.three }}>
              <ThemedText type="smallBold" style={{ color: "#0B1B3A" }}>Emeka Okafor</ThemedText>
              <ThemedText type="caption" style={{ color: "#5B6B8C" }}>Electrician · Ikeja</ThemedText>
            </View>
            <Ionicons name="star" size={14} color={Colors.sun} />
            <ThemedText type="smallBold" style={{ color: "#0B1B3A", marginLeft: 3 }}>4.9</ThemedText>
          </View>
        </View>
      )}

      {kind === "book" && (
        <View style={[sheet, { width: width - 64, padding: Spacing.three }]}>
          <ThemedText type="smallBold" style={{ color: "#0B1B3A" }}>Pick a date</ThemedText>
          <View style={{ flexDirection: "row", gap: Spacing.two, marginTop: Spacing.two + 2 }}>
            {[["Tue", "17"], ["Wed", "18"], ["Thu", "19"], ["Fri", "20"]].map(([d, n], i) => (
              <View key={d} style={{ flex: 1, height: 62, borderRadius: Radius.md, alignItems: "center", justifyContent: "center", backgroundColor: i === 1 ? B.blue600 : B.blue50 }}>
                <ThemedText type="caption" style={{ color: i === 1 ? "#FFF" : "#5B6B8C" }}>{d}</ThemedText>
                <ThemedText type="bold" style={{ color: i === 1 ? "#FFF" : "#0B1B3A" }}>{n}</ThemedText>
              </View>
            ))}
          </View>
          <ThemedText type="smallBold" style={{ color: "#0B1B3A", marginTop: Spacing.three }}>Pick a time</ThemedText>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: Spacing.two, marginTop: Spacing.two + 2 }}>
            {["10:00 AM", "12:00 PM", "02:00 PM"].map((t, i) => (
              <View key={t} style={{ paddingHorizontal: 14, height: 36, borderRadius: Radius.sm + 2, alignItems: "center", justifyContent: "center", backgroundColor: i === 2 ? B.blue600 : B.blue50 }}>
                <ThemedText type="smallBold" style={{ color: i === 2 ? "#FFF" : "#1A44B8" }}>{t}</ThemedText>
              </View>
            ))}
          </View>
        </View>
      )}

      {kind === "relax" && (
        <View style={{ alignItems: "center" }}>
          <View style={{ width: 92, height: 92, borderRadius: 46, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", ...Shadow.lifted }}>
            <Ionicons name="checkmark" size={52} color={B.success} />
          </View>
          <View style={[sheet, { marginTop: Spacing.four, paddingHorizontal: Spacing.four, paddingVertical: Spacing.three, alignItems: "center" }]}>
            <ThemedText type="smallBold" style={{ color: "#0B1B3A" }}>Job completed</ThemedText>
            <View style={{ flexDirection: "row", marginTop: Spacing.two, gap: 4 }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <Ionicons key={n} name="star" size={24} color={Colors.sun} />
              ))}
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

export default function OnboardingItem({ item }: { item: Slide }) {
  const theme = useTheme();
  return (
    <View style={{ width }}>
      <Illustration kind={item.kind} />
      <View style={{ paddingHorizontal: Spacing.four, marginTop: Spacing.four + 4 }}>
        <ThemedText type="label" style={{ color: theme.accent }}>{item.eyebrow}</ThemedText>
        <ThemedText type="title" style={{ marginTop: Spacing.two }}>{item.title}</ThemedText>
        <ThemedText themeColor="textSecondary" style={{ marginTop: Spacing.three, lineHeight: 24 }}>{item.description}</ThemedText>
      </View>
    </View>
  );
}
