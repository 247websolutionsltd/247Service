import Button from "@/components/button";
import OnboardingItem from "@/components/onboard";
import Paginator from "@/components/paginator";
import { ThemedText } from "@/components/themed-text";
import { Spacing } from "@/constants/theme";
import { onboardingData } from "@/data/onboardData";
import { useTheme } from "@/hooks/use-theme";
import { goReplace } from "@/lib/nav";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRef, useState } from "react";
import { FlatList, StatusBar, TouchableOpacity, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

export default function Onboarding() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [index, setIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const listRef = useRef<FlatList<any> | null>(null);
  const last = index === onboardingData.length - 1;

  const onViewable = useRef(({ viewableItems }: any) => {
    const next = viewableItems[0]?.index;
    if (typeof next === "number") setIndex(next);
  }).current;
  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const markSeen = async () => {
    try {
      await AsyncStorage.setItem("onboarded", "true");
    } catch (e) {
      console.error("Unable to save onboarding status", e);
    }
  };

  const finish = async () => {
    setBusy(true);
    await markSeen();
    setBusy(false);
    goReplace("/auth/register");
  };

  const next = () => (last ? finish() : listRef.current?.scrollToIndex({ index: index + 1 }));

  const skip = async () => {
    await markSeen();
    goReplace("/auth/logIn");
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar barStyle="light-content" />
      <FlatList
        ref={listRef}
        data={onboardingData}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => <OnboardingItem item={item} />}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewable}
        viewabilityConfig={viewConfig}
        style={{ flex: 1 }}
      />

      {/* skip sits over the blue banner */}
      <SafeAreaView edges={["top"]} pointerEvents="box-none" style={{ position: "absolute", top: 0, right: 0 }}>
        <TouchableOpacity onPress={skip} hitSlop={12} style={{ paddingHorizontal: Spacing.four, paddingTop: Spacing.three }}>
          <ThemedText type="smallBold" style={{ color: "#FFF" }}>
            Skip
          </ThemedText>
        </TouchableOpacity>
      </SafeAreaView>

      <View style={{ paddingHorizontal: Spacing.four, paddingBottom: insets.bottom + Spacing.three, paddingTop: Spacing.three }}>
        <View style={{ alignItems: "center", marginBottom: Spacing.three }}>
          <Paginator count={onboardingData.length} currentIndex={index} />
        </View>
        <Button title={last ? "Get started" : "Continue"} icon="arrow-forward" onPress={next} loading={busy} />
        <TouchableOpacity onPress={skip} hitSlop={8} style={{ alignItems: "center", marginTop: Spacing.three }}>
          <ThemedText type="small" themeColor="textSecondary">
            Already have an account? <ThemedText type="smallBold" themeColor="accent">Sign in</ThemedText>
          </ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );
}
