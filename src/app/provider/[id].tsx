import Avatar from "@/components/avatar";
import Button from "@/components/button";
import Header, { RoundButton } from "@/components/header";
import { ThemedText } from "@/components/themed-text";
import { Card, EmptyState, HeroDecor, Rating } from "@/components/ui";
import { Colors, Radius, Spacing } from "@/constants/theme";
import { useBookings } from "@/context/BookingsContext";
import { categoryById, providerById, reviewsFor, startingPrice } from "@/data/services";
import { useTheme } from "@/hooks/use-theme";
import { formatMoney } from "@/lib/format";
import { goWith } from "@/lib/nav";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, StatusBar, TouchableOpacity, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function ProviderScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { isFavorite, toggleFavorite } = useBookings();
  const p = providerById(id);

  if (!p) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
        <Header title="Pro" />
        <EmptyState icon="alert-circle" title="Pro not found" text="This profile is no longer available." />
      </SafeAreaView>
    );
  }

  const cat = categoryById(p.categoryId);
  const reviews = reviewsFor(p.id);
  const openDays = DAY_NAMES.filter((_, i) => !p.closedDays.includes(i));
  const book = (service?: string) => goWith(`/book/${p.id}`, service ? { service } : {});

  const stats: { icon: "star" | "briefcase" | "ribbon" | "flash"; label: string; value: string }[] = [
    { icon: "star", label: "Rating", value: p.rating.toFixed(1) },
    { icon: "briefcase", label: "Jobs done", value: `${p.jobs}+` },
    { icon: "ribbon", label: "Experience", value: `${p.years} yrs` },
    { icon: "flash", label: "Replies in", value: p.responds.replace("~", "") },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 + insets.bottom }}>
        <View style={{ backgroundColor: Colors.hero, paddingTop: insets.top + Spacing.two, paddingHorizontal: Spacing.three, paddingBottom: 64, borderBottomLeftRadius: 36, borderBottomRightRadius: 36, overflow: "hidden" }}>
          <HeroDecor />
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <RoundButton icon="arrow-back" onHero label="Go back" onPress={() => router.back()} />
            <RoundButton icon={isFavorite(p.id) ? "heart" : "heart-outline"} onHero label={isFavorite(p.id) ? "Remove from saved" : "Save pro"} onPress={() => toggleFavorite(p.id)} />
          </View>
          <View style={{ alignItems: "center", marginTop: Spacing.three }}>
            <Avatar name={p.name} size={92} tint={cat?.tint} color={cat?.color} />
            <View style={{ flexDirection: "row", alignItems: "center", marginTop: Spacing.three }}>
              <ThemedText type="subtitle" style={{ color: "#FFF" }}>
                {p.name}
              </ThemedText>
              {p.verified && <Ionicons name="checkmark-circle" size={20} color="#FFF" style={{ marginLeft: 6 }} />}
            </View>
            <ThemedText style={{ color: Colors.heroMuted, marginTop: 2 }}>
              {cat?.title} · {p.area}
            </ThemedText>
          </View>
        </View>

        {/* stats */}
        <View style={{ paddingHorizontal: Spacing.three, marginTop: -34 }}>
          <Card style={{ flexDirection: "row", paddingVertical: Spacing.three }}>
            {stats.map((s, i) => (
              <View key={s.label} style={{ flex: 1, alignItems: "center", borderLeftWidth: i === 0 ? 0 : 1, borderLeftColor: theme.line }}>
                <Ionicons name={s.icon} size={18} color={s.icon === "star" ? Colors.sun : theme.accent} />
                <ThemedText type="bold" style={{ marginTop: 4 }}>
                  {s.value}
                </ThemedText>
                <ThemedText type="caption" themeColor="textSecondary">
                  {s.label}
                </ThemedText>
              </View>
            ))}
          </Card>
        </View>

        <View style={{ paddingHorizontal: Spacing.three, marginTop: Spacing.four }}>
          <ThemedText type="big">About</ThemedText>
          <ThemedText themeColor="textSecondary" style={{ marginTop: Spacing.two, lineHeight: 24 }}>
            {p.about}
          </ThemedText>
          <View style={{ flexDirection: "row", alignItems: "center", marginTop: Spacing.three }}>
            <Ionicons name="calendar-outline" size={16} color={theme.accent} />
            <ThemedText type="small" themeColor="textSecondary" style={{ marginLeft: 6 }}>
              Available {openDays.length === 7 ? "every day" : openDays.join(", ")}
            </ThemedText>
          </View>
        </View>

        {/* services */}
        <View style={{ paddingHorizontal: Spacing.three, marginTop: Spacing.five }}>
          <ThemedText type="big" style={{ marginBottom: Spacing.three }}>
            Services & prices
          </ThemedText>
          <Card style={{ paddingVertical: 0 }}>
            {p.services.map((s, i) => (
              <TouchableOpacity
                key={s.id}
                activeOpacity={0.7}
                onPress={() => book(s.id)}
                accessibilityRole="button"
                accessibilityLabel={`Book ${s.name}`}
                style={{ flexDirection: "row", alignItems: "center", paddingVertical: Spacing.three, borderBottomWidth: i === p.services.length - 1 ? 0 : 1, borderBottomColor: theme.line }}
              >
                <View style={{ flex: 1 }}>
                  <ThemedText type="smallBold">{s.name}</ThemedText>
                  <ThemedText type="caption" themeColor="textSecondary" style={{ marginTop: 2 }}>
                    <Ionicons name="time-outline" size={12} color={theme.textSecondary} /> {s.duration}
                  </ThemedText>
                </View>
                <ThemedText type="bold" themeColor="accent">
                  {formatMoney(s.price)}
                </ThemedText>
                <Ionicons name="chevron-forward" size={16} color={theme.inkSoft} style={{ marginLeft: Spacing.two }} />
              </TouchableOpacity>
            ))}
          </Card>
          <ThemedText type="caption" themeColor="textSecondary" style={{ marginTop: Spacing.two, lineHeight: 17 }}>
            Prices are starting rates. Materials and parts are billed separately if needed.
          </ThemedText>
        </View>

        {/* reviews */}
        <View style={{ paddingHorizontal: Spacing.three, marginTop: Spacing.five }}>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: Spacing.three }}>
            <ThemedText type="big">Reviews</ThemedText>
            <Rating value={p.rating} count={p.reviewCount} size={14} />
          </View>
          <View style={{ gap: Spacing.two + 2 }}>
            {reviews.map((r, i) => (
              <Card key={i} flat>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Avatar name={r.name} size={34} round />
                  <View style={{ flex: 1, marginLeft: Spacing.two + 2 }}>
                    <ThemedText type="smallBold">{r.name}</ThemedText>
                    <ThemedText type="caption" themeColor="textSecondary">
                      {r.when}
                    </ThemedText>
                  </View>
                  <View style={{ flexDirection: "row" }}>
                    {Array.from({ length: r.rating }).map((_, n) => (
                      <Ionicons key={n} name="star" size={12} color={Colors.sun} />
                    ))}
                  </View>
                </View>
                <ThemedText type="small" themeColor="textSecondary" style={{ marginTop: Spacing.two, lineHeight: 20 }}>
                  {r.text}
                </ThemedText>
              </Card>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* sticky booking bar */}
      <View
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          flexDirection: "row",
          alignItems: "center",
          gap: Spacing.three,
          paddingHorizontal: Spacing.three,
          paddingTop: Spacing.three,
          paddingBottom: Math.max(insets.bottom, Spacing.three),
          backgroundColor: theme.card,
          borderTopWidth: 1,
          borderTopColor: theme.line,
          borderTopLeftRadius: Radius.lg,
          borderTopRightRadius: Radius.lg,
        }}
      >
        <View>
          <ThemedText type="caption" themeColor="textSecondary">
            Starting from
          </ThemedText>
          <ThemedText type="big">{formatMoney(startingPrice(p))}</ThemedText>
        </View>
        <Button title="Book now" icon="arrow-forward" onPress={() => book()} style={{ flex: 1 }} />
      </View>
    </View>
  );
}
