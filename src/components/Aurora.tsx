import { useEffect } from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";

// Soft light blobs drawn as radial gradients (works on web, iOS and Android without CSS blur).
function Blob({
  color,
  opacity,
  size,
  left,
  top,
  dx,
  dy,
  duration,
}: {
  color: string;
  opacity: number;
  size: number;
  left: number;
  top: number;
  dx: number;
  dy: number;
  duration: number;
}) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withRepeat(withTiming(1, { duration, easing: Easing.inOut(Easing.ease) }), -1, true);
  }, [p, duration]);
  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: p.value * dx }, { translateY: p.value * dy }, { scale: 0.95 + p.value * 0.2 }],
  }));
  const id = `g${color.replace("#", "")}`;
  return (
    <Animated.View style={[{ position: "absolute", left, top, width: size, height: size }, style]}>
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id={id} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={color} stopOpacity={opacity} />
            <Stop offset="1" stopColor={color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width={size} height={size} fill={`url(#${id})`} />
      </Svg>
    </Animated.View>
  );
}

export default function Aurora() {
  const { width: w, height: h } = useWindowDimensions();
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { overflow: "hidden" }]}>
      <Blob color="#ff0000" opacity={0.45} size={w * 0.9} left={-w * 0.25} top={-w * 0.3} dx={w * 0.3} dy={h * 0.2} duration={22000} />
      <Blob color="#2f6bff" opacity={0.55} size={w * 0.85} left={w * 0.45} top={h * 0.05} dx={-w * 0.3} dy={h * 0.15} duration={26000} />
      <Blob color="#8a2be2" opacity={0.45} size={w * 0.8} left={w * 0.1} top={h * 0.55} dx={w * 0.2} dy={-h * 0.25} duration={30000} />
    </View>
  );
}
