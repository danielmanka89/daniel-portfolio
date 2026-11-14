import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Head } from "expo-router/head";
import { Platform, View } from "react-native";
import { site } from "@/lib/site";

export default function RootLayout() {
  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      {Platform.OS === "web" && (
        <Head>
          <title>{`${site.name} — ${site.role}`}</title>
          <meta name="description" content={site.role} />
          <link rel="icon" type="image/svg+xml" href="/logo/dlm-mark.svg" />
        </Head>
      )}
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#000" }, animation: "fade" }} />
    </View>
  );
}
