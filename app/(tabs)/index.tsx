import { ThemedText } from "@/components/themed-text";
import TrackCard from "@/components/trackCard";
import React from "react";
import {
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Colors } from "@/constants/theme";

const terrains = [
  {
    id: "1",
    name: "Circuit de la vilaine",
    city: "Thiembronne",
    isOpen: false,
  },
  {
    id: "2",
    name: "Circuit de moto cross d'Isbergues",
    city: "Isbergues",
    isOpen: false,
  },
  {
    id: "3",
    name: "Moto cross Clarques",
    city: "Clarques",
    lastVisited: "il y a 1 semaine",
    isOpen: true,
  },
];

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-black text-white">
      <ScrollView className="flex-1">
        <View className="flex-row justify-between items-center mt-6 mb-6 px-5">
          <View>
            <ThemedText className="text-white" type="title">
              Bonjour, Arthur 👋
            </ThemedText>
            <ThemedText className="text-white" type="subtitle">
              Où tu roules aujourdhui ?
            </ThemedText>
          </View>
        </View>
        <Image
          source={require("@/assets/images/moto1.jpg")}
          style={{ width: "100%", height: 300 }}
          contentFit="cover"
          className="mb-6"
        />
        <View className="px-5">
          <TouchableOpacity
            style={{
              backgroundColor: Colors[colorScheme ?? "light"].tabIconSelected,
            }}
            className="rounded-2xl mt-12 py-4 flex-row justify-center items-center gap-2 mb-7"
          >
            <ThemedText className="text-white font-medium text-base">
              Trouver un terrain
            </ThemedText>
          </TouchableOpacity>

          <ThemedText className="text-white font-medium text-base mb-3">
            Nos recommendations pour vous
          </ThemedText>
          {terrains.map((terrain) => (
            <TrackCard key={terrain.id} terrain={terrain} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
