import Avatar from "@/components/avatar";
import BookingCard from "@/components/booking-card";
import { RoundButton } from "@/components/header";
import { ProviderTile } from "@/components/provider-card";
import { ThemedText } from "@/components/themed-text";
import { Card, HeroDecor, IconBadge, SectionHeader } from "@/components/ui";
import { Brand } from "@/constants/brand";
import { Colors, Radius, Shadow, Spacing, TabBarSpace } from "@/constants/theme";
import { useBookings } from "@/context/BookingsContext";
import { useAuth } from "@/context/PageContext";
import { categories, PROMO_CODE, providers, categoryById, startingPrice } from "@/data/services";
import { useTheme } from "@/hooks/use-theme";
import { formatMoney, greeting } from "@/lib/format";
import { go } from "@/lib/nav";
import { Ionicons } from "@expo/vector-icons";
import { useMemo } from "react";
import { ScrollView, StatusBar, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const HOME_CATEGORIES = categories.slice(0, 7);

export default function Home() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { owner } = useAuth();
  const { bookings, notifications } = useBookings();
  const firstName = owner.name.split(" ")[0] || "there";
  const unread = notifications.some((n) => n.unread);

  const next = useMemo(
    () => bookings.filter((b) => b.status === "upcoming").sort((a, b) => a.scheduledAt - b.scheduledAt)[0],
    [bookings],
  );
  const topRated = useMemo(() => [...providers].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount).slice(0, 6), []);
  const popular = useMemo(
    () =>
      [
        providers.find((p) => p.id === "p-coolbreeze"),
        providers.find((p) => p.id === "p-bayo"),
        providers.find((p) => p.id === "p-sparkle"),
      ].flatMap((p) => (p ? [p] : [])),
    [],
  );
  const isFirst = bookings.length === 0;

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: TabBarSpace + Spacing.four }}>
        {/* ---------- blue header with search ---------- */}
        <View
          style={{
            backgroundColor: Colors.hero,
            paddingTop: insets.top + Spacing.three,
            paddingHorizontal: Spacing.three,
            paddingBottom: 60,
            borderBottomLeftRadius: 36,
            borderBottomRightRadius: 36,
            overflow: "hidden",
          }}
        >
          <HeroDecor />
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Avatar name={owner.name || "?"} size={46} onHero />
            <View style={{ flex: 1, marginLeft: Spacing.three }}>
              <ThemedText type="caption" style={{ color: Colors.heroMuted }}>
                {greeting()}
              </ThemedText>
              <ThemedText type="bold" style={{ color: "#FFF" }} numberOfLines={1}>
                {firstName}
              </ThemedText>
            </View>
            <RoundButton icon="notifications-outline" onHero dot={unread} label="Notifications" onPress={() => go("/notifications")} />
          </View>

          <View style={{ flexDirection: "row", alignItems: "center", marginTop: Spacing.three + 2 }}>
            <Ionicons name="location" size={15} color={Colors.sun} />
            <ThemedText type="small" style={{ color: "#FFF", marginLeft: 5 }} numberOfLines={1}>
              {owner.address || `${Brand.city}, Nigeria`}
            </ThemedText>
          </View>

          <ThemedText type="title" style={{ color: "#FFF", marginTop: Spacing.three, fontSize: 28, lineHeight: 34 }}>
            What needs fixing today?
          </ThemedText>
        </View>

        {/* ---------- floating search ---------- */}
        <View style={{ paddingHorizontal: Spacing.three, marginTop: -28 }}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => go("/(tabs)/explore")}
            accessibilityRole="search"
            accessibilityLabel="Search for a service or pro"
            style={{
              flexDirection: "row",
              alignItems: "center",
              height: 56,
              borderRadius: Radius.md,
              paddingHorizontal: Spacing.three,
              backgroundColor: theme.card,
              borderWidth: 1,
              borderColor: theme.line,
              ...Shadow.lifted,
            }}
          >
            <Ionicons name="search" size={20} color={theme.accent} />
            <ThemedText themeColor="inkSoft" style={{ flex: 1, marginLeft: Spacing.two + 2 }}>
              Search plumber, AC repair, cleaning…
            </ThemedText>
            <View style={{ width: 36, height: 36, borderRadius: Radius.sm, backgroundColor: theme.accentSurface, alignItems: "center", justifyContent: "center" }}>
              <Ionicons name="options" size={18} color={theme.accent} />
            </View>
          </TouchableOpacity>
        </View>

        {/* ---------- categories ---------- */}
        <View style={{ paddingHorizontal: Spacing.three, marginTop: Spacing.four }}>
          <SectionHeader title="Services" action="See all" onAction={() => go("/(tabs)/explore")} />
          <View style={{ flexDirection: "row", flexWrap: "wrap", rowGap: Spacing.three }}>
            {[...HOME_CATEGORIES, null].map((c) => {
              const more = c === null;
              return (
                <TouchableOpacity
                  key={more ? "more" : c.id}
                  activeOpacity={0.8}
                  onPress={() => (more ? go("/(tabs)/explore") : go(`/category/${c.id}`))}
                  accessibilityRole="button"
                  accessibilityLabel={more ? "More services" : c.label}
                  style={{ width: "25%", alignItems: "center" }}
                >
                  <IconBadge
                    icon={more ? "grid" : c.icon}
                    size={60}
                    bg={more ? theme.cardAlt : c.tint}
                    color={more ? theme.textSecondary : c.color}
                  />
                  <ThemedText type="caption" style={{ marginTop: 6, textAlign: "center", fontWeight: "600" }} numberOfLines={2}>
                    {more ? "More" : c.label}
                  </ThemedText>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* ---------- next booking or promo ---------- */}
        <View style={{ paddingHorizontal: Spacing.three, marginTop: Spacing.five }}>
          {next ? (
            <>
              <SectionHeader title="Your next booking" action="All bookings" onAction={() => go("/(tabs)/bookings")} />
              <BookingCard booking={next} />
            </>
          ) : (
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => go("/(tabs)/explore")}
              style={{ backgroundColor: Colors.palette.navy900, borderRadius: Radius.lg, padding: Spacing.four - 2, overflow: "hidden" }}
            >
              <View style={{ position: "absolute", right: -30, top: -30, width: 140, height: 140, borderRadius: 70, backgroundColor: Colors.palette.blue600, opacity: 0.55 }} />
              <View style={{ position: "absolute", right: 26, bottom: -34, width: 90, height: 90, borderRadius: 45, backgroundColor: Colors.sun, opacity: 0.9 }} />
              <ThemedText type="label" style={{ color: Colors.sun }}>
                {isFirst ? "New customer offer" : "Book a pro"}
              </ThemedText>
              <ThemedText type="subtitle" style={{ color: "#FFF", marginTop: Spacing.one + 2, maxWidth: "70%" }}>
                {isFirst ? "20% off your first booking" : "Need something done at home?"}
              </ThemedText>
              <ThemedText type="small" style={{ color: Colors.heroMuted, marginTop: Spacing.one + 2, maxWidth: "68%" }}>
                {isFirst ? `Use code ${PROMO_CODE} at checkout.` : "Find a trusted pro near you in minutes."}
              </ThemedText>
              <View style={{ flexDirection: "row", alignItems: "center", marginTop: Spacing.three }}>
                <ThemedText type="smallBold" style={{ color: "#FFF" }}>
                  Find a pro
                </ThemedText>
                <Ionicons name="arrow-forward" size={16} color="#FFF" style={{ marginLeft: 6 }} />
              </View>
            </TouchableOpacity>
          )}
        </View>

        {/* ---------- top rated ---------- */}
        <View style={{ marginTop: Spacing.five }}>
          <View style={{ paddingHorizontal: Spacing.three }}>
            <SectionHeader title="Top-rated pros" action="View all" onAction={() => go("/(tabs)/explore")} />
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: Spacing.three, gap: Spacing.three, paddingBottom: Spacing.two }}
          >
            {topRated.map((p) => (
              <ProviderTile key={p.id} provider={p} />
            ))}
          </ScrollView>
        </View>

        {/* ---------- popular services ---------- */}
        <View style={{ paddingHorizontal: Spacing.three, marginTop: Spacing.four }}>
          <SectionHeader title="Popular right now" />
          <Card style={{ paddingVertical: 0 }}>
            {popular.map((p, i) => {
              const cat = categoryById(p.categoryId);
              const lead = p.services[0];
              return (
                <TouchableOpacity
                  key={p.id}
                  activeOpacity={0.7}
                  onPress={() => go(`/provider/${p.id}`)}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    paddingVertical: Spacing.three,
                    borderBottomWidth: i === popular.length - 1 ? 0 : 1,
                    borderBottomColor: theme.line,
                  }}
                >
                  <IconBadge icon={cat?.icon ?? "construct"} size={44} bg={cat?.tint} color={cat?.color} />
                  <View style={{ flex: 1, marginLeft: Spacing.three }}>
                    <ThemedText type="smallBold" numberOfLines={1}>
                      {lead.name}
                    </ThemedText>
                    <ThemedText type="caption" themeColor="textSecondary" numberOfLines={1} style={{ marginTop: 2 }}>
                      {p.name} · {p.area}
                    </ThemedText>
                  </View>
                  <ThemedText type="smallBold" themeColor="accent">
                    {formatMoney(startingPrice(p))}
                  </ThemedText>
                </TouchableOpacity>
              );
            })}
          </Card>
        </View>

        {/* ---------- trust strip ---------- */}
        <View style={{ paddingHorizontal: Spacing.three, marginTop: Spacing.four, flexDirection: "row", gap: Spacing.two + 2 }}>
          {([
            ["shield-checkmark", "Verified pros"],
            ["pricetag", "Upfront prices"],
            ["star", "Rated by you"],
          ] as const).map(([icon, label]) => (
            <Card key={label} flat style={{ flex: 1, alignItems: "center", paddingVertical: Spacing.three, paddingHorizontal: Spacing.two }}>
              <Ionicons name={icon} size={22} color={theme.accent} />
              <ThemedText type="caption" style={{ marginTop: 6, fontWeight: "700", textAlign: "center" }}>
                {label}
              </ThemedText>
            </Card>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
