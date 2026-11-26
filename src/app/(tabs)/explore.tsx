import Container from "@/components/custom-container";
import { ProviderRow } from "@/components/provider-card";
import { ThemedText } from "@/components/themed-text";
import { Chip, EmptyState } from "@/components/ui";
import { Radius, Spacing, TabBarSpace } from "@/constants/theme";
import { categories, matchesQuery, providers, SortKey, sortOptions, sortProviders } from "@/data/services";
import { useTheme } from "@/hooks/use-theme";
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import { ScrollView, TextInput, TouchableOpacity, View } from "react-native";

export default function Explore() {
  const theme = useTheme();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("all");
  const [sort, setSort] = useState<SortKey>("rating");

  const results = useMemo(
    () => sortProviders(providers.filter((p) => (cat === "all" || p.categoryId === cat) && matchesQuery(p, query)), sort),
    [query, cat, sort],
  );

  return (
    <Container edges={["top"]} style={{ paddingBottom: TabBarSpace }}>
      <View style={{ paddingHorizontal: Spacing.three, paddingTop: Spacing.three }}>
        <ThemedText type="large">Explore</ThemedText>
        <ThemedText themeColor="textSecondary" style={{ marginTop: 2 }}>
          {providers.length} verified pros across {categories.length} services
        </ThemedText>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            height: 54,
            marginTop: Spacing.three,
            paddingHorizontal: Spacing.three,
            borderRadius: Radius.md,
            backgroundColor: theme.card,
            borderWidth: 1.5,
            borderColor: query ? theme.accent : theme.line,
          }}
        >
          <Ionicons name="search" size={20} color={theme.accent} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search a pro, service or area"
            placeholderTextColor={theme.inkSoft}
            selectionColor={theme.accent}
            returnKeyType="search"
            autoCorrect={false}
            accessibilityLabel="Search pros"
            style={{ flex: 1, marginLeft: Spacing.two + 2, color: theme.text, fontSize: 16, height: 54 }}
          />
          {query ? (
            <TouchableOpacity onPress={() => setQuery("")} hitSlop={10} accessibilityLabel="Clear search">
              <Ionicons name="close-circle" size={20} color={theme.inkSoft} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: Spacing.three, gap: Spacing.two, paddingTop: Spacing.three }}
        style={{ flexGrow: 0 }}
      >
        <Chip label="All" selected={cat === "all"} onPress={() => setCat("all")} />
        {categories.map((c) => (
          <Chip key={c.id} label={c.label} icon={c.icon} selected={cat === c.id} onPress={() => setCat(c.id)} />
        ))}
      </ScrollView>

      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: Spacing.three, marginTop: Spacing.four, marginBottom: Spacing.three }}>
        <ThemedText type="smallBold">{results.length} {results.length === 1 ? "pro" : "pros"}</ThemedText>
        <View style={{ flexDirection: "row", gap: Spacing.two }}>
          {sortOptions.map((o) => (
            <TouchableOpacity key={o.value} onPress={() => setSort(o.value)} hitSlop={6} accessibilityRole="button" accessibilityState={{ selected: sort === o.value }}>
              <ThemedText type="caption" style={{ fontWeight: "800", color: sort === o.value ? theme.accent : theme.textSecondary }}>
                {o.label}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={{ paddingHorizontal: Spacing.three, gap: Spacing.three }}>
        {results.map((p) => (
          <ProviderRow key={p.id} provider={p} />
        ))}
        {results.length === 0 && (
          <EmptyState
            icon="search"
            title="No pros found"
            text="Try a different word, or clear the filters to see everyone."
          />
        )}
      </View>
    </Container>
  );
}
