import { useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import AudioPlayer from "@/components/AudioPlayer";
import SiteLogo from "@/components/SiteLogo";
import { fallbackDemos, getDemos, useContent } from "@/lib/content";
import { BREAKPOINT_LG, BREAKPOINT_MD } from "@/lib/site";

const nav = [
  { label: "Lyrics" },
  { label: "Videos" },
  { label: "Gallery" },
];

function DemoCard({ id, title, width }: { id: number; title: string; width: number }) {
  const [hover, setHover] = useState(false);
  return (
    <Pressable
      onHoverIn={() => setHover(true)}
      onHoverOut={() => setHover(false)}
      style={[
        styles.card,
        {
          width,
          borderColor: hover ? "#dc2626" : "rgba(255,255,255,0.1)",
          transform: hover
            ? [{ perspective: 1000 }, { scale: 1.03 }]
            : [{ perspective: 1000 }, { rotateX: "6deg" }, { rotateY: "-8deg" }],
        },
      ]}
    >
      <LinearGradient colors={["#171717", "#000"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
      <Text style={styles.cardNum}>#{String(id).padStart(2, "0")}</Text>
      <Text style={styles.cardTitle}>{title}</Text>
    </Pressable>
  );
}

export default function Music() {
  const { width, height } = useWindowDimensions();
  const demos = useContent(getDemos, fallbackDemos);
  const md = width >= BREAKPOINT_MD;
  const pad = md ? 48 : 24;
  const cols = width >= BREAKPOINT_LG ? 3 : width >= 640 ? 2 : 1;
  const gap = 32;
  const cardWidth = (width - pad * 2 - gap * (cols - 1)) / cols;
  const scroll = useRef<{ scrollTo: (o: { y: number; animated: boolean }) => void }>(null);
  const demosY = useRef(0);

  const heroSize = md ? width * 0.14 : width * 0.18;
  const sectionSize = md ? width * 0.1 : width * 0.16;

  return (
    <View style={styles.root}>
      <ScrollView ref={scroll as never} horizontal={false} showsHorizontalScrollIndicator={false} alwaysBounceHorizontal={false}>
        <View style={[styles.hero, { minHeight: height, paddingHorizontal: 24 }]}>
          <LinearGradient colors={["#3a0a0a", "#000"]} style={StyleSheet.absoluteFill} start={{ x: 0.5, y: 0.5 }} end={{ x: 1, y: 1 }} />
          <Text style={[styles.heroTitle, { fontSize: heroSize, lineHeight: heroSize * 0.85, letterSpacing: -0.05 * heroSize }]}>
            My <Text style={{ color: "#dc2626" }}>Sound</Text>
          </Text>
          <Pressable onPress={() => scroll.current?.scrollTo({ y: demosY.current, animated: true })} style={styles.liveDemos}>
            <Text style={styles.liveDemosText}>LIVE DEMOS</Text>
          </Pressable>
        </View>

        <View onLayout={(e) => (demosY.current = e.nativeEvent.layout.y)} style={{ paddingHorizontal: pad, paddingVertical: 96 }}>
          <Text style={[styles.sectionTitle, { fontSize: sectionSize, lineHeight: sectionSize, letterSpacing: -0.05 * sectionSize }]}>
            20 <Text style={{ color: "#dc2626" }}>Demos</Text>
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap, marginTop: 64 }}>
            {demos.map((d) => (
              <DemoCard key={d.id} id={d.id} title={d.title} width={cardWidth} />
            ))}
          </View>
        </View>

        <LinearGradient colors={["#000", "rgba(67,20,7,0.3)", "#000"]} style={{ paddingHorizontal: pad, paddingVertical: 96 }}>
          <Text style={styles.featured}>FEATURED</Text>
          <Text style={[styles.featuredTitle, { fontSize: md ? 72 : 48, lineHeight: md ? 72 : 48 }]}>With The Children</Text>
          <View style={{ maxWidth: 672 }}>
            {/* Add the song at assets/audio/with-the-children.mp3, then replace `null` with
                require("../../assets/audio/with-the-children.mp3") */}
            <AudioPlayer source={null} title="With The Children" />
          </View>
        </LinearGradient>
      </ScrollView>

      <SiteLogo>
        {nav.map((item) => (
          <Link key={item.label} href="/music" style={[styles.navLink, { fontSize: md ? 12 : 10 }]}>
            {item.label}
          </Link>
        ))}
      </SiteLogo>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#000" },
  hero: { alignItems: "center", justifyContent: "center", overflow: "hidden" },
  heroTitle: { color: "#fff", fontWeight: "900", textTransform: "uppercase", textAlign: "center" },
  liveDemos: {
    marginTop: 48,
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#dc2626",
    alignItems: "center",
    justifyContent: "center",
  },
  liveDemosText: { color: "#fff", fontSize: 12, fontWeight: "700", letterSpacing: 3.6 },
  sectionTitle: { color: "#fff", fontWeight: "900", textTransform: "uppercase" },
  card: { aspectRatio: 4 / 5, borderWidth: 1, justifyContent: "flex-end", padding: 24, overflow: "hidden" },
  cardNum: { fontFamily: "monospace", fontSize: 12, color: "#dc2626" },
  cardTitle: { color: "#fff", fontSize: 24, fontWeight: "900", textTransform: "uppercase" },
  featured: { marginBottom: 16, fontSize: 12, fontWeight: "700", letterSpacing: 3.6, color: "#fb923c" },
  featuredTitle: { marginBottom: 40, color: "#ffedd5", fontWeight: "900", textTransform: "uppercase" },
  navLink: { color: "#fff", fontWeight: "600", textTransform: "uppercase", letterSpacing: 2.4 },
});
