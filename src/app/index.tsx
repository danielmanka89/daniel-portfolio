import { useEffect, useState } from "react";
import { Linking, Platform, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import Animated, {
  Easing,
  FadeIn,
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { Image } from "expo-image";
import { Link } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Feather, FontAwesome6 } from "@expo/vector-icons";
import { Outfit_600SemiBold, useFonts } from "@expo-google-fonts/outfit";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";
import Aurora from "@/components/Aurora";
import { SpectrumRing, WaveField } from "@/components/HeroVisuals";
import SiteLogo from "@/components/SiteLogo";
import { BREAKPOINT_LG, BREAKPOINT_MD, RED } from "@/lib/site";

const nav = [
  { href: "/resume", label: "ENGINEER" },
  { href: "/music", label: "MUSIC" },
  { href: "/resume", label: "PROJECTS" },
] as const;

const socials = [
  { label: "Pinterest", icon: "pinterest-p", colors: ["#E60023", "#E60023"] },
  { label: "Instagram", icon: "instagram", colors: ["#D62976", "#4F5BD5"] },
  { label: "Twitter", icon: "x-twitter", colors: ["#1DA1F2", "#1DA1F2"] },
  { label: "Facebook", icon: "facebook-f", colors: ["#1877F2", "#1877F2"] },
] as const;

const nameLines = ["Daniel", "Livingstone", "Manka"];
const ease = Easing.bezier(0.22, 1, 0.36, 1);

type Theme = "dark" | "light";

// A line of the name that slides up out of a mask.
function NameLine({ text, index, size, color, font }: { text: string; index: number; size: number; color: string; font?: string }) {
  const lineHeight = size * 0.92;
  const y = useSharedValue(lineHeight * 1.1);
  useEffect(() => {
    y.value = withDelay(300 + index * 150, withTiming(0, { duration: 900, easing: ease }));
  }, [y, index]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  return (
    <View style={{ overflow: "hidden", paddingBottom: size * 0.06 }}>
      <Animated.Text
        style={[{ fontFamily: font, fontSize: size, lineHeight, letterSpacing: -0.035 * size, color }, style]}
      >
        {text}
      </Animated.Text>
    </View>
  );
}

export default function Home() {
  const { width } = useWindowDimensions();
  const [fontsLoaded] = useFonts({ Outfit_600SemiBold });
  const [theme, setTheme] = useState<Theme>("dark");
  const dark = theme === "dark";
  const wide = width >= BREAKPOINT_LG;
  const md = width >= BREAKPOINT_MD;

  useEffect(() => {
    AsyncStorage.getItem("theme")
      .then((saved) => {
        if (saved === "light" || saved === "dark") setTheme(saved);
      })
      .catch(() => {});
  }, []);

  const toggleTheme = () => {
    const value: Theme = dark ? "light" : "dark";
    setTheme(value);
    AsyncStorage.setItem("theme", value).catch(() => {});
  };

  // Pointer parallax (web with a mouse): portrait and text drift in opposite directions.
  const px = useSharedValue(0);
  const py = useSharedValue(0);
  useEffect(() => {
    if (Platform.OS !== "web") return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px.value = withSpring((e.clientX / window.innerWidth) * 2 - 1, { stiffness: 60, damping: 20 });
      py.value = withSpring((e.clientY / window.innerHeight) * 2 - 1, { stiffness: 60, damping: 20 });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [px, py]);
  const textDrift = useAnimatedStyle(() => ({ transform: [{ translateX: px.value * 8 }, { translateY: py.value * 6 }] }));
  const portraitDrift = useAnimatedStyle(() => ({ transform: [{ translateX: px.value * -18 }, { translateY: py.value * -12 }] }));

  // Portrait floats gently up and down.
  const float = useSharedValue(0);
  useEffect(() => {
    float.value = withDelay(
      1500,
      withRepeat(withSequence(withTiming(-12, { duration: 3000, easing: Easing.inOut(Easing.ease) }), withTiming(0, { duration: 3000, easing: Easing.inOut(Easing.ease) })), -1),
    );
  }, [float]);
  const floatStyle = useAnimatedStyle(() => ({ transform: [{ translateY: float.value }] }));

  // Glow behind the portrait breathes.
  const glow = useSharedValue(0);
  useEffect(() => {
    glow.value = withRepeat(withTiming(1, { duration: 5000, easing: Easing.inOut(Easing.ease) }), -1, true);
  }, [glow]);
  const glowStyle = useAnimatedStyle(() => ({ opacity: 0.6 + 0.4 * glow.value, transform: [{ scale: 0.95 + 0.11 * glow.value }] }));

  const fg = dark ? "#fff" : "#000";
  const muted = dark ? "#a3a3a3" : "#525252";
  const font = fontsLoaded ? "Outfit_600SemiBold" : undefined;

  const baseSize = width >= 1280 ? 104 : md ? 96 : width >= 640 ? 72 : 60;
  const colWidth = wide ? (Math.min(width, 1280) - 96 - 40) / 2 : width - 48;
  const nameSize = Math.min(baseSize, colWidth / 5.7);

  return (
    <View style={[styles.root, { backgroundColor: dark ? "#000" : "#fff" }]}>
      <Aurora />
      <WaveField dark={dark} />

      <ScrollView
        style={StyleSheet.absoluteFill}
        contentContainerStyle={{ flexGrow: 1 }}
        horizontal={false}
        showsHorizontalScrollIndicator={false}
        alwaysBounceHorizontal={false}
      >
        <View style={[styles.hero, { paddingHorizontal: md ? 48 : 24, flexDirection: wide ? "row" : "column", gap: 40 }]}>
          <Animated.View style={[{ flex: wide ? 1 : undefined }, textDrift]}>
            <Animated.Text
              entering={FadeIn.duration(900)}
              style={{ color: fg, fontSize: md ? 60 : 36, fontWeight: "300", fontStyle: "italic" }}
            >
              Hi, I&apos;M
            </Animated.Text>
            <View style={{ marginTop: 12 }}>
              {nameLines.map((line, i) => (
                <NameLine key={line} text={line} index={i} size={nameSize} color={fg} font={font} />
              ))}
            </View>
            <Animated.Text
              entering={FadeInDown.delay(950).duration(800)}
              style={{ marginTop: 32, maxWidth: 448, fontSize: 18, lineHeight: 28, color: muted }}
            >
              A Software Engineer &amp; Musician who empowers brands, builds tech, and creates music with children.
            </Animated.Text>
            <View style={styles.socials}>
              {socials.map(({ label, icon, colors }, i) => (
                <Animated.View key={label} entering={FadeIn.delay(1100 + i * 60).duration(800)}>
                  <Pressable
                    accessibilityLabel={label}
                    style={[styles.social, { backgroundColor: colors[0] }]}
                  >
                    <FontAwesome6 name={icon} size={18} color="#fff" brand />
                  </Pressable>
                </Animated.View>
              ))}
              <Animated.View entering={FadeIn.delay(1500).duration(600)}>
                <Pressable
                  onPress={() => Linking.openURL("https://www.youtube.com").catch(() => {})}
                  style={styles.youtube}
                >
                  <FontAwesome6 name="youtube" size={20} color="#fff" brand />
                  <Text style={styles.youtubeText}>YOUTUBE CHANNEL</Text>
                </Pressable>
              </Animated.View>
            </View>
          </Animated.View>

          <View style={[styles.portraitBox, { flex: wide ? 1 : undefined }]}>
            <View style={styles.portrait}>
              <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { left: "14%", top: "14%", right: "14%", bottom: "14%" }, glowStyle]}>
                <Svg width="100%" height="100%">
                  <Defs>
                    <RadialGradient id="glow" cx="50%" cy="50%" r="50%">
                      <Stop offset="0" stopColor="#ff0000" stopOpacity={0.4} />
                      <Stop offset="0.55" stopColor="#2f6bff" stopOpacity={0.2} />
                      <Stop offset="1" stopColor="#2f6bff" stopOpacity={0} />
                    </RadialGradient>
                  </Defs>
                  <Rect width="100%" height="100%" fill="url(#glow)" />
                </Svg>
              </Animated.View>
              <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, portraitDrift]}>
                <SpectrumRing style={{ position: "absolute", left: "-6%", top: "-6%", width: "112%", height: "112%" }} />
              </Animated.View>
              <Animated.View entering={FadeInDown.delay(300).duration(1200)} style={StyleSheet.absoluteFill}>
                <Animated.View style={[StyleSheet.absoluteFill, portraitDrift]}>
                  <Animated.View
                    style={[
                      StyleSheet.absoluteFill,
                      floatStyle,
                      Platform.OS === "web"
                        ? ({
                            maskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
                            WebkitMaskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
                          } as object)
                        : null,
                    ]}
                  >
                    <Image
                      source={require("../../assets/images/daniel-cutout.png")}
                      accessibilityLabel="Portrait of Daniel Livingstone Manka"
                      style={StyleSheet.absoluteFill}
                      contentFit="contain"
                      contentPosition="bottom"
                    />
                  </Animated.View>
                </Animated.View>
              </Animated.View>
            </View>
          </View>
        </View>
      </ScrollView>

      <SiteLogo onLight={!dark}>
        {nav.map((item, i) => (
          <Animated.View key={item.label} entering={FadeInDown.delay(100 + i * 100).duration(600)}>
            <Link href={item.href} style={{ color: dark ? "#d4d4d4" : "#525252", fontSize: md ? 12 : 10, fontWeight: "600", letterSpacing: 0.2 * (md ? 12 : 10) }}>
              {item.label}
            </Link>
          </Animated.View>
        ))}
      </SiteLogo>

      <Pressable
        onPress={toggleTheme}
        accessibilityLabel={`Switch to ${dark ? "light" : "dark"} mode`}
        style={[styles.themeButton, { backgroundColor: dark ? "#171717" : "#e5e5e5" }]}
      >
        <Feather name={dark ? "moon" : "sun"} size={20} color={dark ? "#d4d4d4" : "#404040"} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, overflow: "hidden" },
  hero: { width: "100%", maxWidth: 1280, alignSelf: "center", alignItems: "center", paddingTop: 112, paddingBottom: 64 },
  socials: { marginTop: 40, flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 12 },
  social: { width: 48, height: 48, alignItems: "center", justifyContent: "center" },
  youtube: { marginLeft: 8, height: 48, flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 28, backgroundColor: RED },
  youtubeText: { color: "#fff", fontSize: 14, fontWeight: "700", letterSpacing: 2.8 },
  portraitBox: { width: "100%", alignItems: "center" },
  portrait: { width: "100%", maxWidth: 512, aspectRatio: 1 },
  themeButton: { position: "absolute", bottom: 24, left: 24, zIndex: 50, width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" },
});
