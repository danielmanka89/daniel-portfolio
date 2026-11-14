import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { AppState, Platform } from "react-native";

// Only the public anon/publishable key belongs here (EXPO_PUBLIC_* values are bundled into the app).
// Never put the service-role / secret key in this project.
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

// True once EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY are set in .env
// (and, for EAS cloud builds, in the EAS environment variables).
export const supabaseConfigured = Boolean(url && anonKey);

// The static web export renders pages in Node, where there is no browser storage, so only persist
// the session when running in a real browser or on a device.
const canPersist = Platform.OS !== "web" || typeof window !== "undefined";

// `null` when the keys are missing, so screens can show a setup hint instead of crashing.
export const supabase = supabaseConfigured
  ? createClient(url!, anonKey!, {
      auth: {
        storage: canPersist ? AsyncStorage : undefined,
        autoRefreshToken: true,
        persistSession: canPersist,
        detectSessionInUrl: Platform.OS === "web" && canPersist,
      },
    })
  : null;

// On phones, only refresh tokens while the app is in the foreground.
if (supabase && Platform.OS !== "web") {
  AppState.addEventListener("change", (state) => {
    if (state === "active") supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
  });
}
