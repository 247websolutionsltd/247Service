import Container from "@/components/custom-container";
import Header from "@/components/header";
import { ThemedText } from "@/components/themed-text";
import { Card, ListRow } from "@/components/ui";
import { Spacing } from "@/constants/theme";
import { useAuth } from "@/context/PageContext";
import { go } from "@/lib/nav";
import { View } from "react-native";

export default function Security() {
  const { owner, updateLogInField } = useAuth();

  return (
    <Container edges={["top", "bottom"]}>
      <Header title="Security" />
      <View style={{ paddingHorizontal: Spacing.three, gap: Spacing.three }}>
        <Card style={{ paddingVertical: 0 }}>
          <ListRow
            icon="key-outline"
            title="Change password"
            subtitle="We'll email you a reset link"
            onPress={() => {
              updateLogInField("email", owner.email);
              go("/auth/forgot");
            }}
            last
          />
        </Card>
        <ThemedText type="caption" themeColor="textSecondary" style={{ lineHeight: 18 }}>
          Signed in as {owner.email}. Never share your password or reset links with anyone, including people claiming to be from support.
        </ThemedText>
      </View>
    </Container>
  );
}
