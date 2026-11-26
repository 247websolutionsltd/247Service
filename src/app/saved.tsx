import Button from "@/components/button";
import Container from "@/components/custom-container";
import Header from "@/components/header";
import { ProviderRow } from "@/components/provider-card";
import { EmptyState } from "@/components/ui";
import { Spacing } from "@/constants/theme";
import { useBookings } from "@/context/BookingsContext";
import { providerById } from "@/data/services";
import { go } from "@/lib/nav";
import { View } from "react-native";

export default function Saved() {
  const { favorites } = useBookings();
  const list = favorites.flatMap((id) => {
    const p = providerById(id);
    return p ? [p] : [];
  });

  return (
    <Container edges={["top", "bottom"]}>
      <Header title="Saved pros" />
      <View style={{ paddingHorizontal: Spacing.three, gap: Spacing.three }}>
        {list.map((p) => (
          <ProviderRow key={p.id} provider={p} />
        ))}
        {list.length === 0 && (
          <EmptyState
            icon="heart-outline"
            title="No saved pros yet"
            text="Tap the heart on any pro to keep them handy for next time."
            action={<Button title="Browse pros" icon="arrow-forward" onPress={() => go("/(tabs)/explore")} />}
          />
        )}
      </View>
    </Container>
  );
}
