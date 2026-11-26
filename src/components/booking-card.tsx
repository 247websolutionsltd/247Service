import { Radius, Spacing } from "@/constants/theme";
import { categoryById } from "@/data/services";
import { useTheme } from "@/hooks/use-theme";
import { dayLabel, formatMoney } from "@/lib/format";
import { go } from "@/lib/nav";
import type { Booking, BookingStatus } from "@/services/bookings";
import { View } from "react-native";
import { ThemedText } from "./themed-text";
import { Card, IconBadge } from "./ui";

export function useStatusStyle() {
  const theme = useTheme();
  return (status: BookingStatus) =>
    ({
      upcoming: { label: "Upcoming", fg: theme.accentText, bg: theme.accentSurface },
      completed: { label: "Completed", fg: theme.success, bg: theme.cardAlt },
      cancelled: { label: "Cancelled", fg: theme.danger, bg: theme.cardAlt },
    })[status];
}

export function StatusPill({ status }: { status: BookingStatus }) {
  const style = useStatusStyle()(status);
  return (
    <View style={{ backgroundColor: style.bg, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.sm }}>
      <ThemedText type="caption" style={{ color: style.fg, fontWeight: "800" }}>
        {style.label}
      </ThemedText>
    </View>
  );
}

export default function BookingCard({ booking: b }: { booking: Booking }) {
  const cat = categoryById(b.categoryId);
  const summary = b.lines.length > 1 ? `${b.lines[0].name} +${b.lines.length - 1} more` : b.lines[0]?.name ?? "Service";
  return (
    <Card onPress={() => go(`/booking/${b.id}`)}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <IconBadge icon={cat?.icon ?? "construct"} size={48} bg={cat?.tint} color={cat?.color} />
        <View style={{ flex: 1, marginLeft: Spacing.three }}>
          <ThemedText type="bold" numberOfLines={1}>
            {b.providerName}
          </ThemedText>
          <ThemedText type="caption" themeColor="textSecondary" numberOfLines={1} style={{ marginTop: 2 }}>
            {summary}
          </ThemedText>
        </View>
        <StatusPill status={b.status} />
      </View>
      <View style={{ height: 1, backgroundColor: "rgba(120,140,180,0.18)", marginVertical: Spacing.three }} />
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <View>
          <ThemedText type="caption" themeColor="textSecondary">
            When
          </ThemedText>
          <ThemedText type="smallBold" style={{ marginTop: 2 }}>
            {dayLabel(b.scheduledAt)} · {b.slot}
          </ThemedText>
        </View>
        <View style={{ alignItems: "flex-end" }}>
          <ThemedText type="caption" themeColor="textSecondary">
            Total
          </ThemedText>
          <ThemedText type="smallBold" style={{ marginTop: 2 }}>
            {formatMoney(b.total)}
          </ThemedText>
        </View>
      </View>
    </Card>
  );
}
