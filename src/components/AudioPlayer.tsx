import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View, type LayoutChangeEvent } from "react-native";
import { useAudioPlayer, useAudioPlayerStatus, type AudioSource } from "expo-audio";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

type ViewProps = {
  title: string;
  ready: boolean;
  playing?: boolean;
  time?: number;
  duration?: number;
  onToggle?: () => void;
  onSeek?: (fraction: number) => void;
};

function PlayerView({ title, ready, playing = false, time = 0, duration = 0, onToggle, onSeek }: ViewProps) {
  const [barWidth, setBarWidth] = useState(0);
  return (
    <View style={[styles.wrap, !ready && { opacity: 0.6 }]}>
      <Pressable onPress={onToggle} accessibilityLabel={playing ? "Pause" : "Play"} style={styles.play}>
        <Text style={styles.playText}>{playing ? "❚❚" : "▶"}</Text>
      </Pressable>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{ready ? title : `${title} — coming soon`}</Text>
        <Pressable
          onLayout={(e: LayoutChangeEvent) => setBarWidth(e.nativeEvent.layout.width)}
          onPress={(e) => barWidth && onSeek?.(Math.max(0, Math.min(1, e.nativeEvent.locationX / barWidth)))}
          style={styles.track}
        >
          <View style={[styles.fill, { width: duration ? `${(time / duration) * 100}%` : "0%" }]} />
        </Pressable>
      </View>
      <Text style={styles.time}>
        {fmt(time)} / {fmt(duration)}
      </Text>
    </View>
  );
}

// The audio engine only exists in a real browser/device, so it is mounted after first render
// (the static web export renders pages in Node, where there is no audio).
function ActivePlayer({ source, title }: { source: AudioSource; title: string }) {
  const player = useAudioPlayer(source);
  const status = useAudioPlayerStatus(player);
  const duration = status.duration ?? 0;
  return (
    <PlayerView
      title={title}
      ready
      playing={status.playing}
      time={status.currentTime ?? 0}
      duration={duration}
      onToggle={() => (status.playing ? player.pause() : player.play())}
      onSeek={(f) => duration && player.seekTo(f * duration)}
    />
  );
}

// `source` is null until the audio file is added (see src/app/music.tsx).
export default function AudioPlayer({ source, title }: { source: AudioSource | null; title: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!source || !mounted) return <PlayerView title={title} ready={source != null} />;
  return <ActivePlayer source={source} title={title} />;
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(251,146,60,0.4)",
    backgroundColor: "rgba(67,20,7,0.4)",
    padding: 12,
    paddingRight: 24,
  },
  play: { width: 48, height: 48, borderRadius: 24, backgroundColor: "#fb923c", alignItems: "center", justifyContent: "center" },
  playText: { fontSize: 18, color: "#000" },
  title: { marginBottom: 8, fontSize: 14, fontWeight: "700", letterSpacing: 2, textTransform: "uppercase", color: "#fed7aa" },
  track: { height: 4, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.15)", justifyContent: "center" },
  fill: { height: "100%", borderRadius: 2, backgroundColor: "#fb923c" },
  time: { fontFamily: "monospace", fontSize: 12, color: "rgba(254,215,170,0.7)" },
});
