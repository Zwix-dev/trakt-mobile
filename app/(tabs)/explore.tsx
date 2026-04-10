import MapView, { PROVIDER_DEFAULT, UserLocationChangeEvent } from 'react-native-maps';
import { Platform, View, TouchableOpacity, StyleSheet } from 'react-native';
import * as Location from 'expo-location';
import { useState, useEffect, useRef } from 'react';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function Explore() {
  const mapRef = useRef<MapView>(null);
  const [initialRegion, setInitialRegion] = useState<{
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  } | null>(null);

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
    // Met à jour le heading de la caméra sans recentrer
    mapRef.current?.animateCamera({
      heading: coordinate.heading ?? 0,
    }, { duration: 300 });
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
      />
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
