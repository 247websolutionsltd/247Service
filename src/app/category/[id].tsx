import Container from "@/components/custom-container";
import Header from "@/components/header";
import { ProviderRow } from "@/components/provider-card";
import { ThemedText } from "@/components/themed-text";
import { Chip, EmptyState, IconBadge } from "@/components/ui";
import { Spacing } from "@/constants/theme";
import { categoryById, providersIn, SortKey, sortOptions, sortProviders } from "@/data/services";
import { useTheme } from "@/hooks/use-theme";
import { useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { ScrollView, View } from "react-native";

export default function CategoryScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const cat = categoryById(id ?? "");
  const [sort, setSort] = useState<SortKey>("rating");
  const list = useMemo(() => sortProviders(providersIn(id ?? ""), sort), [id, sort]);

  if (!cat) {
    return (
      <Container edges={["top", "bottom"]}>
        <Header title="Service" />
        <EmptyState icon="alert-circle" title="Service not found" text="That service category doesn't exist." />
      </Container>
    );
  }

  return (
    <Container edges={["top", "bottom"]}>
      <Header title={cat.label} />
      <View style={{ paddingHorizontal: Spacing.three }}>
        <View style={{ flexDirection: "row", alignItems: "center", backgroundColor: cat.tint, borderRadius: 20, padding: Spacing.three }}>
          <IconBadge icon={cat.icon} size={54} bg={theme.card} color={cat.color} />
          <View style={{ flex: 1, marginLeft: Spacing.three }}>
            <ThemedText type="bold" style={{ color: "#0B1B3A" }}>
              {list.length} {list.length === 1 ? cat.title : `${cat.title}s`} available
            </ThemedText>
            <ThemedText type="small" style={{ color: "#46557A", marginTop: 2 }}>
              {cat.blurb}
            </ThemedText>
          </View>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Spacing.three, gap: Spacing.two, paddingVertical: Spacing.three }} style={{ flexGrow: 0 }}>
        {sortOptions.map((o) => (
          <Chip key={o.value} label={o.label} selected={sort === o.value} onPress={() => setSort(o.value)} />
        ))}
      </ScrollView>

      <View style={{ paddingHorizontal: Spacing.three, gap: Spacing.three }}>
        {list.map((p) => (
          <ProviderRow key={p.id} provider={p} />
        ))}
        {list.length === 0 && <EmptyState icon="people" title="No pros yet" text="We're adding more pros in this category soon." />}
      </View>
    </Container>
  );
}
