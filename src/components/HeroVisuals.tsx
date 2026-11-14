import { useState } from "react";
import { StyleSheet, View, type LayoutChangeEvent, type ViewStyle } from "react-native";
import Animated, { useAnimatedProps, useFrameCallback, useSharedValue } from "react-native-reanimated";
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from "react-native-svg";

// Native (iOS/Android) version of the hero animation, drawn with SVG. Web uses HeroVisuals.web.tsx (canvas).

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

// Seconds since mount, updated every frame on the UI thread.
function useTime() {
  const t = useSharedValue(0);
  useFrameCallback((f) => {
    t.value = (f.timeSinceFirstFrame ?? 0) / 1000;
  });
  return t;
}

const LINES = 28;

function WaveLine({ i, w, h, t, dark }: { i: number; w: number; h: number; t: { value: number }; dark: boolean }) {
  const k = i / (LINES - 1);
  const a = (dark ? 0.14 : 0.12) + k * (dark ? 0.4 : 0.3);
  const r = Math.round(47 + (255 - 47) * k);
  const g = Math.round(107 * (1 - k));
  const b = Math.round(255 * (1 - k));
  const props = useAnimatedProps(() => {
    "worklet";
    const peak = w > 900 ? 0.72 : 0.5;
    const y0 = h * (0.06 + 0.94 * Math.pow(k, 1.25));
    const amp = 10 + 70 * k;
    const time = t.value;
    let d = "";
    for (let x = 0; x <= w; x += 10) {
      const u = x / w;
      const env = 0.25 + 0.75 * Math.exp(-Math.pow((u - peak) / 0.25, 2));
      const wave =
        Math.sin(u * 9 + time * 0.9 + i * 0.35) * 0.55 +
        Math.sin(u * 23 - time * 1.6 + i * 0.12) * 0.3 +
        Math.sin(u * 51 + time * 2.4 + i) * 0.15;
      const y = y0 - Math.abs(wave) * amp * env - wave * 4;
      d += `${x === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
    }
    return { d };
  });
  return <AnimatedPath animatedProps={props} stroke={`rgba(${r},${g},${b},${a})`} strokeWidth={1} fill="none" />;
}

// Full-bleed field of sound-wave lines that swell toward the portrait side.
export function WaveField({ dark }: { dark: boolean }) {
  const [size, setSize] = useState({ w: 0, h: 0 });
  const t = useTime();
  const onLayout = (e: LayoutChangeEvent) => setSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height });
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill} onLayout={onLayout}>
      {size.w > 0 && (
        <Svg width={size.w} height={size.h}>
          {Array.from({ length: LINES }, (_, i) => (
            <WaveLine key={i} i={i} w={size.w} h={size.h} t={t} dark={dark} />
          ))}
        </Svg>
      )}
    </View>
  );
}

const BARS = 120;

// Circular audio-spectrum ring that keeps "playing" behind the portrait.
export function SpectrumRing({ style }: { style?: ViewStyle }) {
  const t = useTime();
  // Drawn in a 100x100 box so it scales to whatever size the parent gives it.
  const bars = useAnimatedProps(() => {
    "worklet";
    const time = t.value;
    const r = 38;
    const beat = Math.pow(Math.max(0, Math.sin(time * Math.PI * 2 * 0.9)), 8);
    let d = "";
    for (let i = 0; i < BARS; i++) {
      const a = (i / BARS) * Math.PI * 2 + time * 0.12;
      const level =
        Math.abs(Math.sin(i * 0.31 + time * 2.1)) * 0.5 +
        Math.abs(Math.sin(i * 0.07 - time * 1.3)) * 0.35 +
        Math.abs(Math.sin(i * 1.7 + time * 3.7)) * 0.15;
      const len = r * (0.04 + 0.22 * level * (0.6 + 0.4 * beat));
      const c = Math.cos(a);
      const s = Math.sin(a);
      d += `M${(50 + c * r).toFixed(2)} ${(50 + s * r).toFixed(2)}L${(50 + c * (r + len)).toFixed(2)} ${(50 + s * (r + len)).toFixed(2)} `;
    }
    return { d };
  });
  const ring = useAnimatedProps(() => {
    "worklet";
    const beat = Math.pow(Math.max(0, Math.sin(t.value * Math.PI * 2 * 0.9)), 8);
    return { r: 38 * (0.97 + 0.02 * beat), strokeOpacity: 0.25 + 0.35 * beat };
  });
  return (
    <View pointerEvents="none" style={[{ aspectRatio: 1 }, style]}>
      <Svg width="100%" height="100%" viewBox="0 0 100 100">
        <Defs>
          <LinearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#ff0000" stopOpacity={0.85} />
            <Stop offset="1" stopColor="#2f6bff" stopOpacity={0.85} />
          </LinearGradient>
        </Defs>
        <AnimatedPath animatedProps={bars} stroke="url(#ringGrad)" strokeWidth={0.7} strokeLinecap="round" fill="none" />
        <AnimatedCircle animatedProps={ring} cx={50} cy={50} stroke="#ff0000" strokeWidth={0.4} fill="none" />
      </Svg>
    </View>
  );
}
