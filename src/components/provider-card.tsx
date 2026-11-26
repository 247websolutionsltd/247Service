import { Colors, Radius, Spacing } from "@/constants/theme";
import { useBookings } from "@/context/BookingsContext";
import { categoryById, Provider, startingPrice } from "@/data/services";
import { useTheme } from "@/hooks/use-theme";
import { formatMoney } from "@/lib/format";
import { go } from "@/lib/nav";
import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity, View } from "react-native";
import Avatar from "./avatar";
import { ThemedText } from "./themed-text";
import { Card, Rating } from "./ui";

function Verified() {
  return <Ionicons name="checkmark-circle" size={15} color={Colors.palette.blue500} style={{ marginLeft: 4 }} />;
}

function Heart({ id, size = 20 }: { id: string; size?: number }) {
  const theme = useTheme();
  const { isFavorite, toggleFavorite } = useBookings();
  const on = isFavorite(id);
  return (
    <TouchableOpacity
      onPress={() => toggleFavorite(id)}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel={on ? "Remove from saved" : "Save pro"}
    >
      <Ionicons name={on ? "heart" : "heart-outline"} size={size} color={on ? theme.danger : theme.inkSoft} />
    </TouchableOpacity>
  );
}

/** Full-width list card used on Explore, category and Saved screens. */
export function ProviderRow({ provider: p }: { provider: Provider }) {
  const cat = categoryById(p.categoryId);
  return (
    <Card onPress={() => go(`/provider/${p.id}`)} style={{ flexDirection: "row", alignItems: "center" }}>
      <Avatar name={p.name} size={64} tint={cat?.tint} color={cat?.color} />
      <View style={{ flex: 1, marginLeft: Spacing.three }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <ThemedText type="bold" numberOfLines={1} style={{ flexShrink: 1 }}>
            {p.name}
          </ThemedText>
          {p.verified && <Verified />}
        </View>
        <ThemedText type="caption" themeColor="textSecondary" style={{ marginTop: 2 }} numberOfLines={1}>
          {cat?.title} · {p.area}
        </ThemedText>
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: Spacing.two }}>
          <Rating value={p.rating} count={p.reviewCount} />
          <ThemedText type="caption" themeColor="textSecondary" style={{ marginHorizontal: 6 }}>
            ·
          </ThemedText>
          <ThemedText type="caption" themeColor="textSecondary">
            {p.jobs}+ jobs
          </ThemedText>
        </View>
      </View>
      <View style={{ alignItems: "flex-end", justifyContent: "space-between", alignSelf: "stretch" }}>
        <Heart id={p.id} />
        <View style={{ alignItems: "flex-end" }}>
          <ThemedText type="caption" themeColor="textSecondary">
            from
          </ThemedText>
          <ThemedText type="smallBold" themeColor="accent">
            {formatMoney(startingPrice(p))}
          </ThemedText>
        </View>
      </View>
    </Card>
  );
}

/** Compact vertical card for horizontal carousels. */
export function ProviderTile({ provider: p, width = 196 }: { provider: Provider; width?: number }) {
  const theme = useTheme();
  const cat = categoryById(p.categoryId);
  return (
    <Card onPress={() => go(`/provider/${p.id}`)} style={{ width, padding: 0, overflow: "hidden" }}>
      <View style={{ height: 84, backgroundColor: cat?.tint, alignItems: "center", justifyContent: "center" }}>
        <View style={{ position: "absolute", right: -18, top: -18, width: 84, height: 84, borderRadius: 42, backgroundColor: "rgba(255,255,255,0.45)" }} />
        <Ionicons name={cat?.icon ?? "construct"} size={38} color={cat?.color} />
        <View style={{ position: "absolute", top: Spacing.two + 2, right: Spacing.two + 2, backgroundColor: theme.card, borderRadius: Radius.pill, padding: 6 }}>
          <Heart id={p.id} size={16} />
        </View>
      </View>
      <View style={{ padding: Spacing.three }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <ThemedText type="smallBold" numberOfLines={1} style={{ flexShrink: 1 }}>
            {p.name}
          </ThemedText>
          {p.verified && <Verified />}
        </View>
        <ThemedText type="caption" themeColor="textSecondary" numberOfLines={1} style={{ marginTop: 2 }}>
          {cat?.title} · {p.area}
        </ThemedText>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: Spacing.two + 2 }}>
          <Rating value={p.rating} count={p.reviewCount} size={12} />
          <ThemedText type="caption" themeColor="accent" style={{ fontWeight: "800" }}>
            {formatMoney(startingPrice(p))}
          </ThemedText>
        </View>
      </View>
    </Card>
  );
}
