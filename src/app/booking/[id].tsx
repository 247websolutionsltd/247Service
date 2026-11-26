import Avatar from "@/components/avatar";
import { StatusPill } from "@/components/booking-card";
import Button from "@/components/button";
import Container from "@/components/custom-container";
import Input from "@/components/custom-input";
import Header from "@/components/header";
import { ThemedText } from "@/components/themed-text";
import { Card, DetailRow, EmptyState, IconBadge, StarPicker } from "@/components/ui";
import { Colors, Spacing } from "@/constants/theme";
import { Brand } from "@/constants/brand";
import { useBookings } from "@/context/BookingsContext";
import { categoryById } from "@/data/services";
import { useTheme } from "@/hooks/use-theme";
import { formatMoney, longDate } from "@/lib/format";
import { go, goReplace } from "@/lib/nav";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Linking, View } from "react-native";

export default function BookingDetail() {
  const theme = useTheme();
  const { id, new: isNew } = useLocalSearchParams<{ id?: string; new?: string }>();
  const { getBooking, cancelBooking, completeBooking, rateBooking } = useBookings();
  const b = getBooking(id);

  const [busy, setBusy] = useState<"cancel" | "complete" | "rate" | null>(null);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [error, setError] = useState<string | null>(null);

  // `back` after a fresh booking should land on the list, not the booking form
  const leave = () => (isNew ? goReplace("/(tabs)/bookings") : router.back());

  if (!b) {
    return (
      <Container edges={["top", "bottom"]}>
        <Header title="Booking" onBack={leave} />
        <EmptyState icon="alert-circle" title="Booking not found" text="It may still be loading, or it's no longer available." />
      </Container>
    );
  }

  const cat = categoryById(b.categoryId);

  const run = async (kind: "cancel" | "complete" | "rate", fn: () => Promise<{ ok: boolean; error?: string }>) => {
    setError(null);
    setBusy(kind);
    const res = await fn();
    setBusy(null);
    if (!res.ok) setError(res.error ?? "Something went wrong. Please try again.");
  };

  const confirmCancel = () =>
    Alert.alert("Cancel this booking?", `${b.providerName} will be told you can't make it. You haven't been charged.`, [
      { text: "Keep booking", style: "cancel" },
      { text: "Cancel booking", style: "destructive", onPress: () => run("cancel", () => cancelBooking(b.id)) },
    ]);

  const confirmDone = () =>
    Alert.alert("Was the job completed?", "Confirm only once the pro has finished the work to your satisfaction.", [
      { text: "Not yet", style: "cancel" },
      { text: "Yes, it's done", onPress: () => run("complete", () => completeBooking(b.id)) },
    ]);

  const submitRating = () => {
    if (rating < 1) return setError("Tap a star to rate this job.");
    run("rate", () => rateBooking(b.id, rating, review));
  };

  return (
    <Container edges={["top", "bottom"]}>
      <Header title="Booking details" onBack={leave} right={<StatusPill status={b.status} />} />
      <View style={{ paddingHorizontal: Spacing.three, gap: Spacing.three }}>
        {isNew && b.status === "upcoming" && (
          <View style={{ backgroundColor: Colors.hero, borderRadius: 20, padding: Spacing.four, alignItems: "center", overflow: "hidden" }}>
            <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: "#FFF", alignItems: "center", justifyContent: "center" }}>
              <Ionicons name="checkmark" size={38} color={Colors.palette.success} />
            </View>
            <ThemedText type="subtitle" style={{ color: "#FFF", marginTop: Spacing.three }}>
              Booking confirmed
            </ThemedText>
            <ThemedText style={{ color: Colors.heroMuted, marginTop: Spacing.one, textAlign: "center" }}>
              {b.providerName} will arrive on {longDate(b.scheduledAt)} around {b.slot}.
            </ThemedText>
          </View>
        )}

        <Card style={{ flexDirection: "row", alignItems: "center" }}>
          <Avatar name={b.providerName} size={56} tint={cat?.tint} color={cat?.color} />
          <View style={{ flex: 1, marginLeft: Spacing.three }}>
            <ThemedText type="bold" numberOfLines={1}>
              {b.providerName}
            </ThemedText>
            <ThemedText type="caption" themeColor="textSecondary" style={{ marginTop: 2 }}>
              {cat?.title} · {b.area}
            </ThemedText>
          </View>
          <Button title="Profile" variant="soft" small onPress={() => go(`/provider/${b.providerId}`)} />
        </Card>

        <Card>
          <DetailRow label="Date" value={longDate(b.scheduledAt)} />
          <DetailRow label="Arrival" value={b.slot} />
          <DetailRow label="Address" value={b.address} />
          {b.notes ? <DetailRow label="Notes" value={b.notes} /> : null}
          <DetailRow label="Payment" value={b.payment === "cash" ? "Cash after the job" : "Bank transfer after the job"} />
          <DetailRow label="Reference" value={b.reference} last />
        </Card>

        <Card>
          <ThemedText type="smallBold" style={{ marginBottom: Spacing.one }}>
            Services
          </ThemedText>
          {b.lines.map((l) => (
            <DetailRow key={l.name} label={l.name} value={formatMoney(l.price)} />
          ))}
          <DetailRow label="Service fee" value={formatMoney(b.serviceFee)} />
          {b.discount > 0 && <DetailRow label={`Promo ${b.promo ?? ""}`} value={`−${formatMoney(b.discount)}`} />}
          <DetailRow label="Total" value={formatMoney(b.total)} bold last />
        </Card>

        {b.status === "completed" &&
          (typeof b.rating === "number" ? (
            <Card>
              <ThemedText type="smallBold">Your review</ThemedText>
              <View style={{ flexDirection: "row", gap: 4, marginTop: Spacing.two }}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Ionicons key={n} name={n <= (b.rating ?? 0) ? "star" : "star-outline"} size={22} color={n <= (b.rating ?? 0) ? Colors.sun : theme.inkSoft} />
                ))}
              </View>
              {b.review ? (
                <ThemedText type="small" themeColor="textSecondary" style={{ marginTop: Spacing.two, lineHeight: 20 }}>
                  {b.review}
                </ThemedText>
              ) : null}
            </Card>
          ) : (
            <Card>
              <ThemedText type="big">How did it go?</ThemedText>
              <ThemedText type="small" themeColor="textSecondary" style={{ marginTop: 2, marginBottom: Spacing.three }}>
                Rate {b.providerName} to help other customers.
              </ThemedText>
              <StarPicker value={rating} onChange={setRating} />
              <Input desc placeholder="Share a few words (optional)" value={review} onChangeText={setReview} />
              <Button title="Submit review" onPress={submitRating} loading={busy === "rate"} style={{ marginTop: Spacing.two }} />
            </Card>
          ))}

        {error ? (
          <ThemedText type="small" style={{ color: theme.danger }}>
            {error}
          </ThemedText>
        ) : null}

        {b.status === "upcoming" && (
          <View style={{ gap: Spacing.three }}>
            <Button title="Job is done" iconLeft="checkmark-circle-outline" onPress={confirmDone} loading={busy === "complete"} disabled={busy !== null} />
            <Button title="Cancel booking" variant="danger" onPress={confirmCancel} loading={busy === "cancel"} disabled={busy !== null} />
          </View>
        )}
        {b.status !== "upcoming" && (
          <Button title="Book again" icon="arrow-forward" variant={b.status === "cancelled" ? "primary" : "soft"} onPress={() => go(`/provider/${b.providerId}`)} />
        )}

        <Card flat style={{ flexDirection: "row", alignItems: "center" }}>
          <IconBadge icon="headset" size={40} />
          <View style={{ flex: 1, marginHorizontal: Spacing.three }}>
            <ThemedText type="smallBold">Need to change something?</ThemedText>
            <ThemedText type="caption" themeColor="textSecondary">
              Our team replies fast.
            </ThemedText>
          </View>
          <Button title="Contact" small variant="secondary" onPress={() => Linking.openURL(`tel:${Brand.supportPhone.replace(/\s/g, "")}`)} />
        </Card>
      </View>
    </Container>
  );
}
