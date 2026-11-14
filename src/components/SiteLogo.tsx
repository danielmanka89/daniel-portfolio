import { Image } from "expo-image";
import { Link } from "expo-router";
import { Platform, StyleSheet, View, useWindowDimensions } from "react-native";
import { BREAKPOINT_MD } from "@/lib/site";

// Logo + menu share the top-right corner on every page. The logo is drawn for dark backgrounds,
// so on light sections it sits in a #111111 box. On web the animated SVG is loaded by URL so its
// built-in SMIL animation keeps running; native shows the bundled SVG.
const nativeLogo = require("../../assets/logo/dlm-logo-animated.svg");

export default function SiteLogo({ onLight = false, children }: { onLight?: boolean; children?: React.ReactNode }) {
  const { width } = useWindowDimensions();
  const wide = width >= BREAKPOINT_MD;
  const h = wide ? 64 : 48;
  const source = Platform.OS === "web" ? { uri: "/logo/dlm-logo-animated.svg" } : nativeLogo;

  return (
    <View style={[styles.wrap, { right: wide ? 48 : 24, gap: wide ? 40 : 20 }]} pointerEvents="box-none">
      {children}
      <Link href="/" accessibilityLabel="Daniel Livingstone Manka — home">
        <View style={onLight ? styles.box : undefined}>
          <Image source={source} style={{ height: h, width: h * (640 / 352) }} contentFit="contain" />
        </View>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: "absolute", top: 24, zIndex: 30, flexDirection: "row", alignItems: "center" },
  box: { backgroundColor: "#111111", padding: 12 },
});
