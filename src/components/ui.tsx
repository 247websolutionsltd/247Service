import { Colors, Radius, Shadow, Spacing } from "@/constants/theme";
import { IconName } from "@/data/services";
import { useAppTheme } from "@/context/PageContext";
import { useTheme } from "@/hooks/use-theme";
import { Ionicons } from "@expo/vector-icons";
import { ReactNode } from "react";
import { StyleProp, TouchableOpacity, View, ViewStyle } from "react-native";
import { ThemedText } from "./themed-text";

/* ------------------------------ Card ------------------------------------ */
/** White surface with a soft blue shadow in light mode, hairline border in dark mode. */
export function Card({
  children,
  style,
  alt = false,
  flat = false,
  onPress,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  alt?: boolean;
  /** No shadow, just a border (for cards nested inside other cards). */
  flat?: boolean;
  onPress?: () => void;
}) {
  const theme = useTheme();
  const { themeMode } = useAppTheme();
  const raised = !alt && !flat && themeMode === "light";
  const base: ViewStyle = {
    backgroundColor: alt ? theme.accentSurface : theme.card,
    borderRadius: Radius.lg,
    borderWidth: raised ? 0 : 1,
    borderColor: theme.line,
    padding: Spacing.three,
    ...(raised ? Shadow.card : {}),
  };
  if (onPress)
    return (
      <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={[base, style]}>
        {children}
      </TouchableOpacity>
    );
  return <View style={[base, style]}>{children}</View>;
}

/* --------------------------- Hero decoration ---------------------------- */
/** Overlapping rings and blobs that give blue hero surfaces depth (no gradient dependency). */
export function HeroDecor() {
  return (
    <View pointerEvents="none" style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
      <View style={{ position: "absolute", width: 280, height: 280, borderRadius: 140, right: -110, top: -120, borderWidth: 38, borderColor: "rgba(255,255,255,0.07)" }} />
      <View style={{ position: "absolute", width: 150, height: 150, borderRadius: 75, right: 40, top: 30, backgroundColor: "rgba(255,255,255,0.06)" }} />
      <View style={{ position: "absolute", width: 220, height: 220, borderRadius: 110, left: -100, bottom: -130, backgroundColor: Colors.heroDeep, opacity: 0.55 }} />
    </View>
  );
}

/* ------------------------------ IconBadge ------------------------------- */
export function IconBadge({
  icon,
  size = 46,
  color,
  bg,
  round = false,
}: {
  icon: IconName;
  size?: number;
  color?: string;
  bg?: string;
  round?: boolean;
}) {
  const theme = useTheme();
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: round ? size / 2 : size * 0.3,
        backgroundColor: bg ?? theme.accentSurface,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Ionicons name={icon} size={size * 0.48} color={color ?? theme.accent} />
    </View>
  );
}

/* -------------------------------- Chip ---------------------------------- */
export function Chip({
  label,
  selected,
  onPress,
  icon,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: IconName;
}) {
  const theme = useTheme();
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: Spacing.three,
        height: 40,
        borderRadius: Radius.md,
        backgroundColor: selected ? theme.cta : theme.card,
        borderWidth: 1,
        borderColor: selected ? theme.cta : theme.line,
      }}
    >
      {icon && <Ionicons name={icon} size={15} color={selected ? theme.ctaText : theme.textSecondary} style={{ marginRight: 6 }} />}
      <ThemedText type="smallBold" style={{ color: selected ? theme.ctaText : theme.text }}>
        {label}
      </ThemedText>
    </TouchableOpacity>
  );
}

/* ------------------------------ Segmented ------------------------------- */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string; count?: number }[];
  value: T;
  onChange: (v: T) => void;
}) {
  const theme = useTheme();
  return (
    <View style={{ flexDirection: "row", backgroundColor: theme.cardAlt, borderRadius: Radius.md, padding: 4 }}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <TouchableOpacity
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            style={{
              flex: 1,
              height: 38,
              borderRadius: Radius.sm,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: on ? theme.card : "transparent",
            }}
          >
            <ThemedText type="smallBold" style={{ color: on ? theme.accent : theme.textSecondary }}>
              {o.label}
              {o.count ? ` (${o.count})` : ""}
            </ThemedText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

/* ------------------------------- Rating --------------------------------- */
export function Rating({ value, count, size = 13 }: { value: number; count?: number; size?: number }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <Ionicons name="star" size={size} color={Colors.sun} />
      <ThemedText style={{ fontSize: size, lineHeight: size + 4, fontWeight: "800", marginLeft: 3 }}>{value.toFixed(1)}</ThemedText>
      {count !== undefined && (
        <ThemedText themeColor="textSecondary" style={{ fontSize: size - 1, lineHeight: size + 4, marginLeft: 3 }}>
          ({count})
        </ThemedText>
      )}
    </View>
  );
}

/** Tappable 1–5 star input. */
export function StarPicker({ value, onChange, size = 36 }: { value: number; onChange: (v: number) => void; size?: number }) {
  const theme = useTheme();
  return (
    <View style={{ flexDirection: "row", gap: Spacing.two }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <TouchableOpacity key={n} onPress={() => onChange(n)} hitSlop={6} accessibilityRole="button" accessibilityLabel={`${n} star${n > 1 ? "s" : ""}`}>
          <Ionicons name={n <= value ? "star" : "star-outline"} size={size} color={n <= value ? Colors.sun : theme.inkSoft} />
        </TouchableOpacity>
      ))}
    </View>
  );
}

/* ------------------------------- Toggle --------------------------------- */
export function Toggle({ value, onValueChange, label }: { value: boolean; onValueChange: (v: boolean) => void; label?: string }) {
  const theme = useTheme();
  return (
    <TouchableOpacity
      onPress={() => onValueChange(!value)}
      activeOpacity={0.9}
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      style={{
        width: 52,
        height: 30,
        borderRadius: 15,
        backgroundColor: value ? theme.accent : theme.controlOff,
        paddingHorizontal: 4,
        justifyContent: "center",
        alignItems: value ? "flex-end" : "flex-start",
      }}
    >
      <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: value ? theme.ctaText : theme.controlThumb }} />
    </TouchableOpacity>
  );
}

/* --------------------------- SectionHeader ------------------------------ */
export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  const theme = useTheme();
  return (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: Spacing.three }}>
      <ThemedText type="big">{title}</ThemedText>
      {action && (
        <TouchableOpacity onPress={onAction} hitSlop={10}>
          <ThemedText type="smallBold" style={{ color: theme.accent }}>
            {action}
          </ThemedText>
        </TouchableOpacity>
      )}
    </View>
  );
}

/* ------------------------------- ListRow -------------------------------- */
export function ListRow({
  icon,
  title,
  subtitle,
  onPress,
  right,
  last = false,
  danger = false,
}: {
  icon: IconName;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  right?: ReactNode;
  last?: boolean;
  danger?: boolean;
}) {
  const theme = useTheme();
  return (
    <TouchableOpacity
      disabled={!onPress}
      onPress={onPress}
      activeOpacity={0.7}
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: Spacing.three,
        borderBottomWidth: last ? 0 : 1,
        borderBottomColor: theme.line,
      }}
    >
      <IconBadge icon={icon} size={42} color={danger ? theme.danger : undefined} />
      <View style={{ flex: 1, marginLeft: Spacing.three }}>
        <ThemedText type="smallBold" style={danger ? { color: theme.danger } : undefined}>
          {title}
        </ThemedText>
        {subtitle ? (
          <ThemedText type="caption" themeColor="textSecondary" style={{ marginTop: 2 }}>
            {subtitle}
          </ThemedText>
        ) : null}
      </View>
      {right ?? (onPress ? <Ionicons name="chevron-forward" size={18} color={theme.inkSoft} /> : null)}
    </TouchableOpacity>
  );
}

/* ------------------------------- DetailRow ------------------------------ */
export function DetailRow({ label, value, last = false, bold = false }: { label: string; value: string; last?: boolean; bold?: boolean }) {
  const theme = useTheme();
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        paddingVertical: Spacing.three - 4,
        borderBottomWidth: last ? 0 : 1,
        borderBottomColor: theme.line,
        gap: Spacing.three,
      }}
    >
      <ThemedText type="small" themeColor="textSecondary">
        {label}
      </ThemedText>
      <ThemedText type={bold ? "bold" : "smallBold"} style={{ flexShrink: 1, textAlign: "right" }}>
        {value}
      </ThemedText>
    </View>
  );
}

/* ------------------------------ EmptyState ------------------------------ */
export function EmptyState({ icon, title, text, action }: { icon: IconName; title: string; text: string; action?: ReactNode }) {
  return (
    <View style={{ alignItems: "center", paddingVertical: Spacing.five, paddingHorizontal: Spacing.four }}>
      <IconBadge icon={icon} size={72} round />
      <ThemedText type="big" style={{ marginTop: Spacing.three, textAlign: "center" }}>
        {title}
      </ThemedText>
      <ThemedText themeColor="textSecondary" style={{ marginTop: Spacing.one, textAlign: "center", lineHeight: 22 }}>
        {text}
      </ThemedText>
      {action ? <View style={{ marginTop: Spacing.four, alignSelf: "stretch" }}>{action}</View> : null}
    </View>
  );
}
