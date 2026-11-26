import AuthShell from "@/components/auth-shell";
import Button from "@/components/button";
import Input from "@/components/custom-input";
import { ThemedText } from "@/components/themed-text";
import { Card, IconBadge } from "@/components/ui";
import { Brand } from "@/constants/brand";
import { Spacing } from "@/constants/theme";
import { useAuth } from "@/context/PageContext";
import { useTheme } from "@/hooks/use-theme";
import { go } from "@/lib/nav";
import { useState } from "react";
import { TouchableOpacity, View } from "react-native";

export default function LogIn() {
  const theme = useTheme();
  const { logInForm, updateLogInField, handleLogin, loading } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const submit = () => {
    if (!logInForm.email.trim() || !logInForm.password) {
      setError("Enter your email and password to continue.");
      return;
    }
    setError(null);
    handleLogin();
  };

  return (
    <AuthShell hero title={"Home help,\nsorted."} subtitle={`Sign in to ${Brand.name} and book a pro.`}>
      <Input
        label="Email"
        icon="mail-outline"
        placeholder="you@example.com"
        autoCapitalize="none"
        keyboardType="email-address"
        value={logInForm.email}
        onChangeText={(t) => updateLogInField("email", t)}
      />
      <Input
        label="Password"
        icon="lock-closed-outline"
        placeholder="Enter your password"
        password
        value={logInForm.password}
        onChangeText={(t) => updateLogInField("password", t)}
        error={error}
      />
      <TouchableOpacity onPress={() => go("/auth/forgot")} style={{ alignSelf: "flex-end", paddingVertical: Spacing.two }}>
        <ThemedText type="smallBold" style={{ color: theme.accent }}>
          Forgot password?
        </ThemedText>
      </TouchableOpacity>

      <Button title="Sign in" onPress={submit} loading={loading} style={{ marginTop: Spacing.two }} />

      <Card alt flat style={{ flexDirection: "row", alignItems: "center", marginTop: Spacing.four }}>
        <IconBadge icon="shield-checkmark" bg={theme.card} />
        <ThemedText type="small" themeColor="textSecondary" style={{ flex: 1, marginLeft: Spacing.three, lineHeight: 20 }}>
          Every pro on {Brand.name} is rated by real customers, so you can book with confidence.
        </ThemedText>
      </Card>

      <View style={{ flex: 1, minHeight: Spacing.four }} />
      <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
        <ThemedText type="small" themeColor="textSecondary">
          New to {Brand.name}?{" "}
        </ThemedText>
        <TouchableOpacity onPress={() => go("/auth/register")} hitSlop={8}>
          <ThemedText type="smallBold" style={{ color: theme.accent }}>
            Create account
          </ThemedText>
        </TouchableOpacity>
      </View>
    </AuthShell>
  );
}
