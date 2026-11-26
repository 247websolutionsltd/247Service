import { Radius } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type IconName = keyof typeof Ionicons.glyphMap;

const TAB_META: Record<string, { label: string; icon: IconName; iconActive: IconName }> = {
  home: { label: "Home", icon: "home-outline", iconActive: "home" },
  explore: { label: "Explore", icon: "search-outline", iconActive: "search" },
  bookings: { label: "Bookings", icon: "calendar-outline", iconActive: "calendar" },
  profile: { label: "Profile", icon: "person-outline", iconActive: "person" },
};

const ORDER = ["home", "explore", "bookings", "profile"];

/** Flat, full-width tab bar. The active tab gets a tinted pill behind its icon. */
function CustomTabBar({ state, navigation }: any) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const routes = ORDER.map((name) => state.routes.find((r: any) => r.name === name)).filter(Boolean);
  const focusedName = state.routes[state.index]?.name;

  return (
    <View
      style={[
        styles.bar,
        { backgroundColor: theme.card, borderTopColor: theme.line, paddingBottom: Math.max(insets.bottom, 8) },
      ]}
    >
      {routes.map((route: any) => {
        const meta = TAB_META[route.name];
        const focused = focusedName === route.name;
        const color = focused ? theme.accent : theme.textSecondary;
        return (
          <Pressable
            key={route.key}
            onPress={() => navigation.navigate(route.name)}
            style={styles.tab}
            accessibilityRole="button"
            accessibilityLabel={meta.label}
            accessibilityState={{ selected: focused }}
          >
            <View style={[styles.pill, { backgroundColor: focused ? theme.accentSurface : "transparent" }]}>
              <Ionicons name={focused ? meta.iconActive : meta.icon} size={22} color={color} />
            </View>
            <Text style={[styles.label, { color, fontWeight: focused ? "800" : "500" }]}>{meta.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <CustomTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="home" options={{ title: "Home" }} />
      <Tabs.Screen name="explore" options={{ title: "Explore" }} />
      <Tabs.Screen name="bookings" options={{ title: "Bookings" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    paddingTop: 8,
    borderTopWidth: 1,
  },
  tab: { flex: 1, alignItems: "center", justifyContent: "center", gap: 2 },
  pill: { width: 56, height: 30, borderRadius: Radius.pill, alignItems: "center", justifyContent: "center" },
  label: { fontSize: 11 },
});
