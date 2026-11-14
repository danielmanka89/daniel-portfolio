import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { AppState, Platform } from "react-native";

// Only the public anon/publishable key belongs here (EXPO_PUBLIC_* values are bundled into the app).
// Never put the service-role / secret key in this project.
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  throw new Error(
    "Missing Supabase env vars. Copy .env.example to .env and set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.",
  );
}

// The static web export renders pages in Node, where there is no browser storage, so only persist
// the session when running in a real browser or on a device.
const canPersist = Platform.OS !== "web" || typeof window !== "undefined";

export const supabase = createClient(url, anonKey, {
  auth: {
    storage: canPersist ? AsyncStorage : undefined,
    autoRefreshToken: true,
    persistSession: canPersist,
    detectSessionInUrl: Platform.OS === "web" && canPersist,
  },
});

// On phones, only refresh tokens while the app is in the foreground.
if (Platform.OS !== "web") {
  AppState.addEventListener("change", (state) => {
    if (state === "active") supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
  });
}
