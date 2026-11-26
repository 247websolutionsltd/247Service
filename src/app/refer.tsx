import Button from "@/components/button";
import Container from "@/components/custom-container";
import Header from "@/components/header";
import { ThemedText } from "@/components/themed-text";
import { Card, HeroDecor, IconBadge } from "@/components/ui";
import { Brand } from "@/constants/brand";
import { Colors, Radius, Spacing } from "@/constants/theme";
import { useAuth } from "@/context/PageContext";
import { IconName } from "@/data/services";
import { Share, View } from "react-native";

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: "paper-plane", title: "Share your code", text: "Send your invite code to friends and family." },
  { icon: "person-add", title: "They join", text: `They sign up on ${Brand.name} and book their first pro.` },
  { icon: "home", title: "Everyone gets a tidy home", text: "Help your circle find trusted pros without the guesswork." },
];

export default function Refer() {
  const { owner } = useAuth();
  const share = () =>
    Share.share({
      message: `Book trusted electricians, plumbers, cleaners, painters and AC technicians on ${Brand.name}. Use my invite code ${owner.referralCode} when you join, and try code FIRST20 for 20% off your first booking.`,
    });

  return (
    <Container edges={["top", "bottom"]}>
      <Header title="Invite friends" />
      <View style={{ paddingHorizontal: Spacing.three }}>
        <View style={{ backgroundColor: Colors.hero, borderRadius: Radius.xl, padding: Spacing.four, overflow: "hidden", alignItems: "center" }}>
          <HeroDecor />
          <IconBadge icon="gift" size={64} round bg="#FFF" color={Colors.palette.blue600} />
          <ThemedText type="title" style={{ color: "#FFF", marginTop: Spacing.three, textAlign: "center" }}>
            Share {Brand.name} with friends
          </ThemedText>
          <View style={{ marginTop: Spacing.four, borderWidth: 1.5, borderStyle: "dashed", borderColor: "rgba(255,255,255,0.5)", borderRadius: Radius.md, paddingHorizontal: Spacing.four, paddingVertical: Spacing.three }}>
            <ThemedText type="caption" style={{ color: Colors.heroMuted, textAlign: "center" }}>
              YOUR INVITE CODE
            </ThemedText>
            <ThemedText style={{ color: "#FFF", fontSize: 28, fontWeight: "800", letterSpacing: 4, textAlign: "center" }}>{owner.referralCode}</ThemedText>
          </View>
        </View>

        <Card style={{ marginTop: Spacing.four }}>
          {steps.map((s, i) => (
            <View key={s.title} style={{ flexDirection: "row", alignItems: "center", paddingVertical: Spacing.two + 2 }}>
              <IconBadge icon={s.icon} />
              <View style={{ flex: 1, marginLeft: Spacing.three }}>
                <ThemedText type="smallBold">
                  {i + 1}. {s.title}
                </ThemedText>
                <ThemedText type="caption" themeColor="textSecondary" style={{ marginTop: 2 }}>
                  {s.text}
                </ThemedText>
              </View>
            </View>
          ))}
        </Card>

        <Button title="Invite friends" iconLeft="share-social" onPress={share} style={{ marginTop: Spacing.four }} />
      </View>
    </Container>
  );
}
