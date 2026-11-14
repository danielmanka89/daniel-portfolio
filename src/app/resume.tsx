import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { Link } from "expo-router";
import SiteLogo from "@/components/SiteLogo";
import { BREAKPOINT_MD, site } from "@/lib/site";

const nav = ["About", "Skills", "Contact"];

const details = [
  ["Name", site.name],
  ["Role", site.role],
  ["Email", site.email],
  ["Location", "—"],
];

export default function Resume() {
  const { width, height } = useWindowDimensions();
  const md = width >= BREAKPOINT_MD;

  const sidebar = (
    <View style={[styles.sidebar, md && { position: "absolute", left: 0, top: 0, bottom: 0, width: 240 }]}>
      <View style={styles.initial}>
        <Text style={styles.initialText}>{site.name[0]}</Text>
      </View>
      <View style={[styles.sideNav, { flexDirection: md ? "column" : "row", gap: md ? 16 : 24, padding: md ? 32 : 24 }]}>
        {nav.map((label) => (
          <Link key={label} href="/resume" style={styles.sideLink}>
            {label}
          </Link>
        ))}
      </View>
      {md && <Text style={styles.copy}>© {new Date().getFullYear()} {site.name}</Text>}
    </View>
  );

  return (
    <View style={styles.root}>
      <ScrollView horizontal={false} showsHorizontalScrollIndicator={false} alwaysBounceHorizontal={false}>
        {!md && sidebar}
        <View style={{ marginLeft: md ? 240 : 0, minHeight: height, flexDirection: md ? "row" : "column" }}>
          <View style={[styles.hello, { flex: md ? 1 : undefined, minHeight: md ? undefined : 240 }]}>
            <Text style={[styles.helloText, { fontSize: md ? 60 : 48, lineHeight: md ? 60 : 48 }]}>
              Hello, I&apos;m <Text style={styles.name}>{site.name}</Text>
            </Text>
          </View>
          <View style={[styles.about, { flex: md ? 1 : undefined, padding: md ? 64 : 40 }]}>
            <View>
              <Text style={styles.aboutTitle}>About</Text>
              <View style={styles.rule} />
            </View>
            <View style={{ gap: 8 }}>
              {details.map(([label, value]) => (
                <View key={label} style={{ flexDirection: "row", gap: 24 }}>
                  <Text style={styles.dt}>{label}</Text>
                  <Text style={styles.dd}>{value}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.body}>
              I&apos;m a software engineer who builds fast, reliable web and mobile applications, and a musician who
              writes and produces my own songs. I bring the same craft to both: clean structure, attention to detail,
              and a focus on how people actually experience the work.
            </Text>
          </View>
        </View>
      </ScrollView>
      {md && sidebar}
      <SiteLogo onLight />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#fff" },
  sidebar: { backgroundColor: "#000" },
  initial: { width: 96, height: 96, backgroundColor: "#facc15", alignItems: "center", justifyContent: "center" },
  initialText: { fontSize: 36, fontWeight: "900", color: "#000" },
  sideNav: { flexWrap: "wrap" },
  sideLink: { color: "#fff", fontSize: 14, fontWeight: "600", textTransform: "uppercase", letterSpacing: 2.8 },
  copy: { position: "absolute", left: 32, bottom: 32, fontSize: 12, color: "rgba(255,255,255,0.5)" },
  hello: { backgroundColor: "#e5e5e5", padding: 40, justifyContent: "flex-end" },
  helloText: { fontWeight: "900", textTransform: "uppercase", color: "#000" },
  name: { backgroundColor: "#facc15" },
  about: { justifyContent: "center", gap: 32 },
  aboutTitle: { fontSize: 30, fontWeight: "900", textTransform: "uppercase", color: "#000" },
  rule: { marginTop: 8, height: 4, width: 64, backgroundColor: "#facc15" },
  dt: { fontSize: 14, fontWeight: "700", textTransform: "uppercase", color: "#000" },
  dd: { fontSize: 14, color: "#525252" },
  body: { fontSize: 16, lineHeight: 26, color: "#404040" },
});
