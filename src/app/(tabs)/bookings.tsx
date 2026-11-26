import BookingCard from "@/components/booking-card";
import Button from "@/components/button";
import Container from "@/components/custom-container";
import { ThemedText } from "@/components/themed-text";
import { EmptyState, Segmented } from "@/components/ui";
import { Spacing, TabBarSpace } from "@/constants/theme";
import { useBookings } from "@/context/BookingsContext";
import { go } from "@/lib/nav";
import type { BookingStatus } from "@/services/bookings";
import { useMemo, useState } from "react";
import { View } from "react-native";

const COPY: Record<BookingStatus, { icon: "calendar-outline" | "checkmark-done" | "close-circle-outline"; title: string; text: string }> = {
  upcoming: { icon: "calendar-outline", title: "No upcoming bookings", text: "Book an electrician, plumber, cleaner or any other pro and it will show up here." },
  completed: { icon: "checkmark-done", title: "Nothing completed yet", text: "Jobs you've confirmed as done will be listed here." },
  cancelled: { icon: "close-circle-outline", title: "No cancelled bookings", text: "Bookings you cancel will appear here." },
};

export default function Bookings() {
  const { bookings } = useBookings();
  const [tab, setTab] = useState<BookingStatus>("upcoming");

  const counts = useMemo(
    () => ({
      upcoming: bookings.filter((b) => b.status === "upcoming").length,
      completed: bookings.filter((b) => b.status === "completed").length,
      cancelled: bookings.filter((b) => b.status === "cancelled").length,
    }),
    [bookings],
  );

  const list = useMemo(() => {
    const items = bookings.filter((b) => b.status === tab);
    return tab === "upcoming" ? items.sort((a, b) => a.scheduledAt - b.scheduledAt) : items.sort((a, b) => b.scheduledAt - a.scheduledAt);
  }, [bookings, tab]);

  const copy = COPY[tab];

  return (
    <Container edges={["top"]} style={{ paddingBottom: TabBarSpace }}>
      <View style={{ paddingHorizontal: Spacing.three, paddingTop: Spacing.three }}>
        <ThemedText type="large">My bookings</ThemedText>
        <View style={{ marginTop: Spacing.three }}>
          <Segmented
            value={tab}
            onChange={setTab}
            options={[
              { value: "upcoming", label: "Upcoming", count: counts.upcoming },
              { value: "completed", label: "Done", count: counts.completed },
              { value: "cancelled", label: "Cancelled", count: counts.cancelled },
            ]}
          />
        </View>
      </View>

      <View style={{ paddingHorizontal: Spacing.three, marginTop: Spacing.three, gap: Spacing.three }}>
        {list.map((b) => (
          <BookingCard key={b.id} booking={b} />
        ))}
        {list.length === 0 && (
          <EmptyState
            icon={copy.icon}
            title={copy.title}
            text={copy.text}
            action={tab === "upcoming" ? <Button title="Find a pro" icon="arrow-forward" onPress={() => go("/(tabs)/explore")} /> : undefined}
          />
        )}
      </View>
    </Container>
  );
}
