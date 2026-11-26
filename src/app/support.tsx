import Container from "@/components/custom-container";
import Header from "@/components/header";
import { ThemedText } from "@/components/themed-text";
import { Card, ListRow } from "@/components/ui";
import { Brand } from "@/constants/brand";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Linking, View } from "react-native";

const faqs = [
  { q: "How do I book a pro?", a: "Pick a service or search for a pro, open their profile, choose the services you need, then select a date, time slot and address. You'll see the full price before you confirm." },
  { q: "When do I pay?", a: "You aren't charged when you book. You pay the pro directly after the job, in cash or by bank transfer, based on the option you picked. Parts and materials are agreed with the pro first." },
  { q: "Can I cancel or reschedule?", a: "Yes. Open the booking from the Bookings tab and tap Cancel booking. To reschedule, cancel and book a new slot with the same pro." },
  { q: "What is the FIRST20 code?", a: "New customers get 20% off the service cost (up to ₦5,000) on their first booking. Enter the code on the review step before confirming." },
  { q: "The job wasn't done properly", a: `Don't confirm the job as done. Contact us at ${Brand.supportEmail} with your booking reference and we'll help sort it out.` },
];

export default function Support() {
  const theme = useTheme();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Container edges={["top", "bottom"]}>
      <Header title="Help & support" />
      <View style={{ paddingHorizontal: Spacing.three }}>
        <Card style={{ paddingVertical: 0 }}>
          <ListRow icon="mail-outline" title="Email us" subtitle={Brand.supportEmail} onPress={() => Linking.openURL(`mailto:${Brand.supportEmail}`)} />
          <ListRow icon="call-outline" title="Call us" subtitle={Brand.supportPhone} onPress={() => Linking.openURL(`tel:${Brand.supportPhone.replace(/\s/g, "")}`)} last />
        </Card>

        <ThemedText type="big" style={{ marginTop: Spacing.five, marginBottom: Spacing.three }}>
          Common questions
        </ThemedText>
        <View style={{ gap: Spacing.two + 2 }}>
          {faqs.map((f, i) => (
            <Card key={f.q} onPress={() => setOpen(open === i ? null : i)}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <ThemedText type="smallBold" style={{ flex: 1 }}>
                  {f.q}
                </ThemedText>
                <Ionicons name={open === i ? "chevron-up" : "chevron-down"} size={18} color={theme.textSecondary} />
              </View>
              {open === i && (
                <ThemedText type="small" themeColor="textSecondary" style={{ marginTop: Spacing.two, lineHeight: 21 }}>
                  {f.a}
                </ThemedText>
              )}
            </Card>
          ))}
        </View>
      </View>
    </Container>
  );
}
