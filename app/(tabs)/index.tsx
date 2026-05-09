import { ThemedText } from "@/components/themed-text";
import TrackCard from "@/components/trackCard";
import React, { useEffect, useRef, useState } from "react";
import {
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  View,
  Switch,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Colors } from "@/constants/theme";
import { ApiResource } from "@/service/ApiResource";
import Feather from "@expo/vector-icons/Feather";
import { IconSymbol } from "@/components/ui/icon-symbol";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import SortBottomSheet, {
  SortBottomSheetRef,
} from "@/components/sort-bottom-sheet";

const api = new ApiResource();

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const [terrains, setTerrains] = useState([]);
  const [open, setOpen] = useState(false);
  const [sortValue, setSortValue] = useState("newest");
  const sortSheetRef = useRef<SortBottomSheetRef>(null);

  useEffect(() => {
    fetchTerrains();
  }, []);

  const fetchTerrainsSorted = async (s: string) => {
    const data = await api.get("tracks?sort=" + s);
    setSortValue(s);
    setTerrains(data as any);
  }

  const fetchTerrains = async () => {
    const data = await api.get("tracks");
    setTerrains(data as any);
  };

  const handleToggle = async (value: boolean) => {
    setOpen(value);
    const response = value
      ? await api.get("tracks?opened=true")
      : await api.get("tracks");

    setTerrains(response as any);
  };

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-black text-white">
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
          source={require("@/assets/images/moto2.jpg")}
          style={{ width: "100%", height: 300 }}
          contentFit="cover"
          className="mb-6"
        />
        <View className="px-5">
          {/* <TouchableOpacity
            style={{
              backgroundColor: Colors[colorScheme ?? "light"].tabIconSelected,
            }}
            className="rounded-2xl mt-12 py-4 flex-row justify-center items-center gap-2 mb-7"
          >
            <ThemedText className="text-white font-medium text-base">
              Trouver un terrain
            </ThemedText>
          </TouchableOpacity> */}

          <View className="flex-row w-full items-center gap-3 mb-6 justify-between mt-7">
            <TouchableOpacity
              onPress={() => sortSheetRef.current?.open()}
              className="w-10 p-1 border border-black rounded-lg flex items-center justify-center bg-red-600"
            >
              <MaterialIcons name="swap-vert" size={20} color="#f0f0f0" />
            </TouchableOpacity>

            <View className="flex-row flex-1 justify-between items-center border border-gray-500 p-1 rounded-lg ">
              <Feather name="search" size={20} color="#888" />
              <TextInput
                placeholderTextColor="#888"
                value={""}
                onChangeText={() => {}}
              />
            </View>

            <TouchableOpacity className="w-10 p-1 border border-black rounded-lg flex items-center justify-center bg-red-600">
              <Feather name="filter" size={20} color="#f0f0f0" />
            </TouchableOpacity>
          </View>

          {terrains && terrains.length > 0 && (
            <ThemedText className="text-white font-medium text-base mb-3">
              {terrains.length} terrain(s) trouvé(s)
            </ThemedText>
          )}

          {terrains && terrains.length > 0 ? (
            terrains.map((terrain: any) => (
              <TrackCard key={terrain.id} terrain={terrain} />
            ))
          ) : (
            <View className="mt-12 items-center">
              <ThemedText className="text-gray-500">
                Aucun terrain disponible
              </ThemedText>
            </View>
          )}
        </View>
      </ScrollView>
      <SortBottomSheet ref={sortSheetRef} onApply={(v) => fetchTerrainsSorted(v)} />
    </SafeAreaView>
  );
}
