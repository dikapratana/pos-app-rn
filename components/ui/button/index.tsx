import { cn } from "@/utils/tailwind";
import { LinearGradient } from "expo-linear-gradient";
import React, { useRef, useState } from "react";
import {
  Animated,
  Easing,
  GestureResponderEvent,
  LayoutChangeEvent,
  Platform,
  Pressable,
  Text,
  View
} from "react-native";

export const Button: React.FC<ButtonProps> = ({
  label = "Button",
  onPress,
  prefix,
  suffix,
  className,
  textClassName,
  disabled = false,
  colors = ["#818cf8", "#6366f1"],
  rippleColor = "rgba(255,255,255,0.3)",
  padding = "py-3.5 px-4",
  rounded = "rounded-full"
}) => {
  const [ripplePos, setRipplePos] = useState({ x: 0, y: 0 });
  const [btnSize, setBtnSize] = useState({ width: 0, height: 0 });
  const rippleScale = useRef(new Animated.Value(0)).current;
  const rippleOpacity = useRef(new Animated.Value(0)).current;

  const startRipple = (event: GestureResponderEvent) => {
    if (disabled) return;
    const { locationX, locationY } = event.nativeEvent;
    setRipplePos({ x: locationX, y: locationY });
    rippleScale.setValue(0);
    rippleOpacity.setValue(0.3);

    Animated.timing(rippleScale, {
      toValue: 1,
      duration: 400,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start(() => {
      Animated.timing(rippleOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    });
  };

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setBtnSize({ width, height });
  };

  const rippleSize = Math.max(btnSize.width, btnSize.height) * 2;

  return (
    <Pressable
      onPress={onPress}
      onPressIn={startRipple}
      disabled={disabled}
      onLayout={onLayout}
      className={cn(
        "overflow-hidden flex-row items-center justify-center active:opacity-90 shadow-lg active:shadow-xl",
        rounded,
        disabled && "opacity-50",
        className
      )}
      style={{
        ...(Platform.OS === "ios" && disabled && { opacity: 0.5 }),
      }}
    >
      <LinearGradient
        colors={colors}
        start={[0, 0]}
        end={[1, 1]}
        className={`w-full justify-center items-center ${rounded} ${padding}`}
      >
        <Animated.View
          pointerEvents="none"
          style={{
            position: "absolute",
            top: ripplePos.y - rippleSize / 2,
            left: ripplePos.x - rippleSize / 2,
            width: rippleSize,
            height: rippleSize,
            borderRadius: rippleSize / 2,
            backgroundColor: rippleColor,
            transform: [{ scale: rippleScale }],
            opacity: rippleOpacity,
          }}
        />
        <View className="flex flex-row items-center justify-center gap-2">
          {prefix && <View className="mr-2">{prefix}</View>}
          <Text
            className={cn(
              "text-white text-[16px] font-semibold tracking-wide",
              textClassName
            )}
          >
            {label}
          </Text>
          {suffix && <View className="ml-2">{suffix}</View>}
        </View>
      </LinearGradient>
    </Pressable>
  );
};
