import { IconSymbol } from '@/components/ui/icon-symbol';
import { ApiResource } from '@/service/ApiResource';
import { Track } from '@/types/Track';
import * as Location from 'expo-location';
import { useEffect, useRef, useState } from 'react';
import { Platform, StyleSheet, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT, UserLocationChangeEvent } from 'react-native-maps';


export default function Explore() {
  const api = new ApiResource();
  const mapRef = useRef<MapView>(null);
  const [initialRegion, setInitialRegion] = useState<{
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  } | null>(null);
  const [terrains, setTerrains] = useState<Track[]>([]);

  useEffect(() => {
    fetchTerrains();
  }, []);

  const fetchTerrains = async () => {
    const data = await api.get("api/tracks");
    const tracks = data as Track[];

    const tracksWithCoords = await Promise.all(
      tracks.map(async (track) => {
        const coords = await convertAddressToCoordinates(track.address as string);
        if (!coords) return null;
        return { ...track, ...coords };
      })
    );

    setTerrains(tracksWithCoords.filter(Boolean) as Track[]);
  };

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      const loc = await Location.getCurrentPositionAsync({});
      setInitialRegion({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    })();
  }, []);

  const onUserLocationChange = (e: UserLocationChangeEvent) => {
    const { coordinate } = e.nativeEvent;
    if (!coordinate) return;
    mapRef.current?.animateCamera({ heading: coordinate.heading ?? 0 }, { duration: 300 });
  };

  const recenter = async () => {
    const loc = await Location.getCurrentPositionAsync({});
    mapRef.current?.animateToRegion({
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    }, 500);
  };

  async function convertAddressToCoordinates(address: string) {
    try {
      const result = await Location.geocodeAsync(address);
      if (result.length > 0) {
        const { latitude, longitude } = result[0];
        return { latitude, longitude };
      } else {
        console.log("Aucun résultat trouvé pour:", address);
        return null;
      }
    } catch (error) {
      console.error("Erreur de géocodage:", error);
      return null;
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <MapView
        ref={mapRef}
        style={{ flex: 1 }}
        provider={Platform.OS === 'android' ? 'google' : PROVIDER_DEFAULT}
        initialRegion={initialRegion ?? {
          latitude: 46.603354,
          longitude: 1.888334,
          latitudeDelta: 10,
          longitudeDelta: 10,
        }}
        showsUserLocation
        showsCompass
        userInterfaceStyle="dark"
        onUserLocationChange={onUserLocationChange}
      >
        {terrains.map((terrain) => (
          <Marker
            key={terrain.id as number}
            coordinate={{ latitude: terrain.latitude ? terrain.latitude : 0, longitude: terrain.longitude ? terrain.longitude : 0 }}
            title={terrain.title as string}
            description="Une petite description ici"
          />
        ))}
      </MapView>

      <TouchableOpacity style={styles.recenterBtn} onPress={recenter}>
        <IconSymbol name="location.fill" size={20} color="#007AFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  recenterBtn: {
    position: 'absolute',
    bottom: 24,
    right: 16,
    backgroundColor: '#1c1c1e',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
});