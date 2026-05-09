import {
  View,
  TouchableOpacity,
  LayoutChangeEvent,
  StyleSheet,
  useColorScheme,
} from "react-native";
import { ThemedText } from "./themed-text";
import React, { useEffect, useState } from "react";
import { IconSymbol } from "@/components/ui/icon-symbol";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { DAYS_FR } from "@/utils/dateUtils";
import { Colors } from "@/constants/theme";


export default function TrackCard({ terrain }: { terrain: any }) {
  const colorScheme = useColorScheme();

  const [isExpanded, setExpanded] = useState(false);
  const [contentHeight, setContentHeight] = useState(0);
  const animatedHeight = useSharedValue(0);

  const onLayout = (event: LayoutChangeEvent) => {
    const h = event.nativeEvent.layout.height;
    if (h > 0 && contentHeight !== h) {
      setContentHeight(h);
    }
  };

  useEffect(() => {
    if (isExpanded && contentHeight > 0) {
      animatedHeight.value = withTiming(contentHeight, { duration: 20 });
    }
  }, [contentHeight, isExpanded, animatedHeight]);

  const toggle = () => {
    const next = !isExpanded;
    setExpanded(next);
    animatedHeight.value = withTiming(next ? contentHeight : 0, {
      duration: 250,
    });
  };

  const collapsableStyle = useAnimatedStyle(() => ({
    height: animatedHeight.value,
    overflow: "hidden",
  }));

  return (
    <View className="bg-[#1a1a1e] rounded-2xl border border-[#2a2a2e] mb-3">
      <View className="flex-row items-center gap-3 p-4">
        <View className="w-12 h-12 bg-[#2a1a10] rounded-xl items-center justify-center shrink-0">
          <ThemedText className="text-xl">🏁</ThemedText>
        </View>

        <View className="flex-1">
          <ThemedText
            className="text-white text-sm font-medium"
            numberOfLines={1}
          >
            {terrain.title}
          </ThemedText>
          <ThemedText className="text-gray-500 text-xs mt-0.5">
            {terrain.address.length > 25 && !isExpanded
              ? terrain.address.substring(0, 25) + "..."
              : terrain.address}
          </ThemedText>
        </View>

        <ThemedText
          className={`text-xs mr-2 py-1 px-2 rounded-lg ${terrain.open ? "text-[#5cb85c] border font-semibold bg-green-200/10 border-1 border-[#5cb85c]/30" : "text-[#d85a30] border font-semibold bg-red-500/10 border-1 border-[#d85a30]/30"}`}
        >
          {terrain.open ? "Ouvert" : "Fermé"}
        </ThemedText>

        <TouchableOpacity onPress={toggle} hitSlop={8}>
          <IconSymbol
            name={isExpanded ? "chevron.up" : "chevron.down"}
            size={18}
            color="#888"
          />
        </TouchableOpacity>
      </View>

      <Animated.View style={collapsableStyle}>
        <View className="px-4 pb-4 gap-2" onLayout={onLayout}>
          <View className="h-px bg-[#2a2a2e] mb-1" />
          <ThemedText
            className="text-white mt-2"
            type="subtitle"
            lightColor="#F0F0F0F0"
            darkColor="#F0F0F0F0"
          >
            Horraires :
          </ThemedText>
          {terrain.schedules.length === 0 && (
            <ThemedText
              className="text-gray-500 text-sm"
              lightColor="#888"
              darkColor="#888"
            >
              Aucun horaire disponible
            </ThemedText>
          )}
          <View style={styles.container}>
            {terrain.schedules.map((schedule: any) => (
              <ThemedText
                key={schedule.id}
                className="text-white text-xs"
                lightColor="#F0F0F0F0"
                darkColor="#F0F0F0F0"
              >
                {DAYS_FR[schedule.dayOfWeek]} : {schedule.openingTime} -{" "}
                {schedule.closingTime}
              </ThemedText>
            ))}
          </View>
          <TouchableOpacity
            style={{
              backgroundColor: Colors[colorScheme ?? "light"].tabIconSelected,
            }}
            className="rounded-2xl mt-6 py-4 flex-row justify-center items-center gap-2 mb-"
          >
            <ThemedText className="text-white font-medium text-base">
              Voir sur la carte
            </ThemedText>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
});
