import Button from "@/components/button";
import Input from "@/components/custom-input";
import Header from "@/components/header";
import { ThemedText } from "@/components/themed-text";
import { Card, DetailRow, EmptyState, IconBadge } from "@/components/ui";
import { Radius, Spacing } from "@/constants/theme";
import { useBookings } from "@/context/BookingsContext";
import { useAuth } from "@/context/PageContext";
import {
  applyPromo,
  categoryById,
  dateKey,
  priceBooking,
  providerById,
  slotTimestamp,
  timeSlots,
  upcomingDays,
} from "@/data/services";
import { useTheme } from "@/hooks/use-theme";
import { formatMoney, longDate } from "@/lib/format";
import { goReplace } from "@/lib/nav";
import type { PaymentMethod } from "@/services/bookings";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const STEPS = ["Services", "Schedule", "Address", "Review"] as const;
const WEEKDAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const PAYMENTS: { value: PaymentMethod; title: string; text: string; icon: "cash-outline" | "swap-horizontal" }[] = [
  { value: "cash", title: "Cash after the job", text: "Pay the pro directly once you're happy with the work.", icon: "cash-outline" },
  { value: "transfer", title: "Bank transfer after the job", text: "Transfer to the pro once the job is done.", icon: "swap-horizontal" },
];

export default function BookScreen() {
  const theme = useTheme();
  const { id, service } = useLocalSearchParams<{ id?: string; service?: string }>();
  const provider = providerById(id);
  const { owner } = useAuth();
  const { bookings, createBooking } = useBookings();

  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string[]>(service ? [service] : []);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [address, setAddress] = useState(owner.address);
  const [notes, setNotes] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("cash");
  const [promoInput, setPromoInput] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // the profile may finish loading after this screen opens
  useEffect(() => {
    setAddress((a) => a || owner.address);
  }, [owner.address]);

  const days = useMemo(() => upcomingDays(14), []);
  const cat = provider ? categoryById(provider.categoryId) : undefined;

  const lines = useMemo(() => (provider ? provider.services.filter((s) => selected.includes(s.id)) : []), [provider, selected]);
  const subtotal = lines.reduce((sum, l) => sum + l.price, 0);
  const isFirst = bookings.length === 0;
  const promo = promoCode ? applyPromo(promoCode, subtotal, isFirst) : null;
  const pricing = priceBooking(subtotal, promo?.ok ? promo.amount : 0);

  if (!provider) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
        <Header title="Book a pro" />
        <EmptyState icon="alert-circle" title="Pro not found" text="This profile is no longer available." />
      </SafeAreaView>
    );
  }

  const toggleService = (sid: string) => setSelected((cur) => (cur.includes(sid) ? cur.filter((x) => x !== sid) : [...cur, sid]));

  const validate = (): string | null => {
    if (step === 0 && lines.length === 0) return "Choose at least one service.";
    if (step === 1 && (!day || !slot)) return "Pick a day and a time slot.";
    if (step === 2 && address.trim().length < 6) return "Enter the full address where the job should happen.";
    return null;
  };

  const next = () => {
    const problem = validate();
    if (problem) return setError(problem);
    setError(null);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const back = () => {
    setError(null);
    if (step === 0) router.back();
    else setStep(step - 1);
  };

  const tryPromo = () => {
    const res = applyPromo(promoInput, subtotal, isFirst);
    if (res.ok) {
      setPromoCode(res.code);
      setPromoMsg({ ok: true, text: `${res.label}: −${formatMoney(res.amount)}` });
    } else {
      setPromoCode("");
      setPromoMsg({ ok: false, text: res.error });
    }
  };

  const confirm = async () => {
    if (!day || !slot) return setError("Pick a day and a time slot.");
    setError(null);
    setBusy(true);
    const res = await createBooking({
      providerId: provider.id,
      providerName: provider.name,
      categoryId: provider.categoryId,
      area: provider.area,
      lines: lines.map((l) => ({ name: l.name, price: l.price })),
      subtotal: pricing.subtotal,
      serviceFee: pricing.serviceFee,
      discount: pricing.discount,
      ...(promo?.ok ? { promo: promo.code } : {}),
      total: pricing.total,
      dateKey: day,
      slot,
      scheduledAt: slotTimestamp(day, slot),
      address: address.trim(),
      ...(notes.trim() ? { notes: notes.trim() } : {}),
      payment,
    });
    setBusy(false);
    if (res.ok) goReplace(`/booking/${res.id}?new=1`);
    else setError(res.error);
  };

  const dayDisabled = (d: Date) => provider.closedDays.includes(d.getDay());
  const isLast = step === STEPS.length - 1;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }} edges={["top", "bottom"]}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Header title="Book a pro" onBack={back} />

      {/* progress */}
      <View style={{ paddingHorizontal: Spacing.three, paddingBottom: Spacing.three }}>
        <View style={{ flexDirection: "row", gap: 6 }}>
          {STEPS.map((s, i) => (
            <View key={s} style={{ flex: 1, height: 5, borderRadius: 3, backgroundColor: i <= step ? theme.accent : theme.line }} />
          ))}
        </View>
        <ThemedText type="caption" themeColor="textSecondary" style={{ marginTop: Spacing.two }}>
          Step {step + 1} of {STEPS.length} · <ThemedText type="caption" style={{ fontWeight: "800" }}>{STEPS[step]}</ThemedText>
        </ThemedText>
      </View>

      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Spacing.three, paddingBottom: Spacing.four }}>
        {/* who */}
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: Spacing.four }}>
          <IconBadge icon={cat?.icon ?? "construct"} size={42} bg={cat?.tint} color={cat?.color} />
          <View style={{ marginLeft: Spacing.three, flex: 1 }}>
            <ThemedText type="smallBold" numberOfLines={1}>
              {provider.name}
            </ThemedText>
            <ThemedText type="caption" themeColor="textSecondary">
              {cat?.title} · {provider.area}
            </ThemedText>
          </View>
        </View>

        {step === 0 && (
          <>
            <ThemedText type="big">What do you need done?</ThemedText>
            <ThemedText themeColor="textSecondary" style={{ marginTop: 2, marginBottom: Spacing.three }}>
              Select one or more services.
            </ThemedText>
            <View style={{ gap: Spacing.two + 2 }}>
              {provider.services.map((s) => {
                const on = selected.includes(s.id);
                return (
                  <TouchableOpacity
                    key={s.id}
                    activeOpacity={0.85}
                    onPress={() => toggleService(s.id)}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: on }}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      padding: Spacing.three,
                      borderRadius: Radius.md,
                      backgroundColor: on ? theme.accentSurface : theme.card,
                      borderWidth: 1.5,
                      borderColor: on ? theme.accent : theme.line,
                    }}
                  >
                    <View style={{ width: 24, height: 24, borderRadius: 7, alignItems: "center", justifyContent: "center", backgroundColor: on ? theme.accent : "transparent", borderWidth: on ? 0 : 1.5, borderColor: theme.controlOff }}>
                      {on && <Ionicons name="checkmark" size={16} color={theme.ctaText} />}
                    </View>
                    <View style={{ flex: 1, marginHorizontal: Spacing.three }}>
                      <ThemedText type="smallBold">{s.name}</ThemedText>
                      <ThemedText type="caption" themeColor="textSecondary" style={{ marginTop: 2 }}>
                        {s.duration}
                      </ThemedText>
                    </View>
                    <ThemedText type="smallBold" themeColor="accent">
                      {formatMoney(s.price)}
                    </ThemedText>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}

        {step === 1 && (
          <>
            <ThemedText type="big">When should they come?</ThemedText>
            <ThemedText themeColor="textSecondary" style={{ marginTop: 2, marginBottom: Spacing.three }}>
              Pick a day, then an arrival slot.
            </ThemedText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: Spacing.two + 2, paddingVertical: 4 }}>
              {days.map((d) => {
                const key = dateKey(d);
                const on = day === key;
                const off = dayDisabled(d);
                return (
                  <TouchableOpacity
                    key={key}
                    disabled={off}
                    onPress={() => setDay(key)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: on, disabled: off }}
                    accessibilityLabel={`${WEEKDAY[d.getDay()]} ${d.getDate()} ${MONTH[d.getMonth()]}${off ? ", unavailable" : ""}`}
                    style={{
                      width: 64,
                      height: 82,
                      borderRadius: Radius.md,
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: on ? theme.cta : theme.card,
                      borderWidth: 1,
                      borderColor: on ? theme.cta : theme.line,
                      opacity: off ? 0.4 : 1,
                    }}
                  >
                    <ThemedText type="caption" style={{ color: on ? theme.ctaText : theme.textSecondary, fontWeight: "700" }}>
                      {WEEKDAY[d.getDay()]}
                    </ThemedText>
                    <ThemedText type="subtitle" style={{ color: on ? theme.ctaText : theme.text, marginVertical: 2 }}>
                      {d.getDate()}
                    </ThemedText>
                    <ThemedText type="caption" style={{ color: on ? theme.ctaText : theme.textSecondary }}>
                      {off ? "Off" : MONTH[d.getMonth()]}
                    </ThemedText>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <ThemedText type="smallBold" style={{ marginTop: Spacing.four, marginBottom: Spacing.two + 2 }}>
              Arrival time
            </ThemedText>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: Spacing.two + 2 }}>
              {timeSlots.map((t) => {
                const on = slot === t;
                return (
                  <TouchableOpacity
                    key={t}
                    onPress={() => setSlot(t)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: on }}
                    style={{
                      paddingHorizontal: Spacing.three + 2,
                      height: 44,
                      borderRadius: Radius.md,
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: on ? theme.cta : theme.card,
                      borderWidth: 1,
                      borderColor: on ? theme.cta : theme.line,
                    }}
                  >
                    <ThemedText type="smallBold" style={{ color: on ? theme.ctaText : theme.text }}>
                      {t}
                    </ThemedText>
                  </TouchableOpacity>
                );
              })}
            </View>
            <ThemedText type="caption" themeColor="textSecondary" style={{ marginTop: Spacing.three, lineHeight: 17 }}>
              The pro will arrive within an hour of the slot you choose.
            </ThemedText>
          </>
        )}

        {step === 2 && (
          <>
            <ThemedText type="big">Where is the job?</ThemedText>
            <ThemedText themeColor="textSecondary" style={{ marginTop: 2, marginBottom: Spacing.two }}>
              We'll share this with the pro once you confirm.
            </ThemedText>
            <Input label="Address" icon="location-outline" placeholder="House number, street, area" value={address} onChangeText={setAddress} />
            <Input label="Notes for the pro (optional)" desc placeholder="Gate code, landmarks, what's wrong, parking…" value={notes} onChangeText={setNotes} />
          </>
        )}

        {step === 3 && (
          <>
            <ThemedText type="big">Review & confirm</ThemedText>
            <Card style={{ marginTop: Spacing.three }}>
              <DetailRow label="When" value={day && slot ? `${longDate(slotTimestamp(day, slot))} · ${slot}` : "—"} />
              <DetailRow label="Where" value={address.trim()} />
              {notes.trim() ? <DetailRow label="Notes" value={notes.trim()} /> : null}
              <DetailRow label="Pro" value={provider.name} last />
            </Card>

            <ThemedText type="smallBold" style={{ marginTop: Spacing.four, marginBottom: Spacing.two + 2 }}>
              Payment
            </ThemedText>
            <View style={{ gap: Spacing.two + 2 }}>
              {PAYMENTS.map((m) => {
                const on = payment === m.value;
                return (
                  <TouchableOpacity
                    key={m.value}
                    onPress={() => setPayment(m.value)}
                    activeOpacity={0.85}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: on }}
                    style={{ flexDirection: "row", alignItems: "center", padding: Spacing.three, borderRadius: Radius.md, backgroundColor: on ? theme.accentSurface : theme.card, borderWidth: 1.5, borderColor: on ? theme.accent : theme.line }}
                  >
                    <IconBadge icon={m.icon} size={40} bg={theme.card} />
                    <View style={{ flex: 1, marginLeft: Spacing.three }}>
                      <ThemedText type="smallBold">{m.title}</ThemedText>
                      <ThemedText type="caption" themeColor="textSecondary" style={{ marginTop: 2 }}>
                        {m.text}
                      </ThemedText>
                    </View>
                    <Ionicons name={on ? "radio-button-on" : "radio-button-off"} size={22} color={on ? theme.accent : theme.controlOff} />
                  </TouchableOpacity>
                );
              })}
            </View>

            <ThemedText type="smallBold" style={{ marginTop: Spacing.four }}>
              Promo code
            </ThemedText>
            <View style={{ flexDirection: "row", alignItems: "flex-start", gap: Spacing.two }}>
              <View style={{ flex: 1 }}>
                <Input icon="pricetag-outline" placeholder="Enter code" autoCapitalize="characters" value={promoInput} onChangeText={setPromoInput} />
              </View>
              <Button title="Apply" variant="soft" onPress={tryPromo} style={{ height: 54, marginTop: Spacing.two }} />
            </View>
            {promoMsg && (
              <ThemedText type="caption" style={{ color: promoMsg.ok ? theme.success : theme.danger, marginBottom: Spacing.two }}>
                {promoMsg.text}
              </ThemedText>
            )}

            <Card style={{ marginTop: Spacing.three }}>
              {lines.map((l) => (
                <DetailRow key={l.name} label={l.name} value={formatMoney(l.price)} />
              ))}
              <DetailRow label="Service fee" value={formatMoney(pricing.serviceFee)} />
              {pricing.discount > 0 && <DetailRow label={`Promo ${promo?.ok ? promo.code : ""}`} value={`−${formatMoney(pricing.discount)}`} />}
              <DetailRow label="Total to pay" value={formatMoney(pricing.total)} bold last />
            </Card>
            <ThemedText type="caption" themeColor="textSecondary" style={{ marginTop: Spacing.two, lineHeight: 17 }}>
              You won't be charged now. Parts and materials, if needed, are agreed with the pro before purchase.
            </ThemedText>
          </>
        )}

        {error ? (
          <ThemedText type="small" style={{ color: theme.danger, marginTop: Spacing.three }}>
            {error}
          </ThemedText>
        ) : null}
      </ScrollView>

      <View style={{ paddingHorizontal: Spacing.three, paddingTop: Spacing.three, borderTopWidth: 1, borderTopColor: theme.line, backgroundColor: theme.card }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: Spacing.three }}>
          <View style={{ minWidth: 92 }}>
            <ThemedText type="caption" themeColor="textSecondary">
              Total
            </ThemedText>
            <ThemedText type="big">{formatMoney(pricing.total)}</ThemedText>
          </View>
          <Button
            title={isLast ? "Confirm booking" : "Continue"}
            icon={isLast ? "checkmark" : "arrow-forward"}
            onPress={isLast ? confirm : next}
            loading={busy}
            style={{ flex: 1 }}
          />
        </View>
      </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
