import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
  Alert,
  Switch,
  StyleSheet,
} from "react-native";
import { Pencil } from 'lucide-react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/ui/icon-symbol";

const AVATAR_LETTERS = (name: string) =>
  name.split(" ").map((n) => n[0]).join("").toUpperCase();

export default function ProfileScreen() {
  const [clubModal, setClubModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [clubName, setClubName] = useState("");
  const [clubEmail, setClubEmail] = useState("");
  const [clubMessage, setClubMessage] = useState("");
  const [notifications, setNotifications] = useState(true);

  const [user, setUser] = useState({
    name: "Arthur Duval",
    email: "arthur.duval18@gmail.com",
    pseudo: "Zwix",
    license: "FFM",
    phone: "+33 6 12 34 56 78",
    bio: "Passionné de moto cross depuis 10 ans 🏍️",
  });

  const [editForm, setEditForm] = useState({ ...user });

  const handleSave = () => {
    setUser({ ...editForm });
    setEditModal(false);
  };

  const handleClubSubmit = () => {
    if (!clubName || !clubEmail) {
      Alert.alert("Erreur", "Merci de remplir tous les champs obligatoires.");
      return;
    }
    Alert.alert("Demande envoyée !", "Nous reviendrons vers vous rapidement.");
    setClubModal(false);
    setClubName(""); setClubEmail(""); setClubMessage("");
  };

  return (
    <SafeAreaView className="flex-1 bg-black" edges={["top"]}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View className="bg-neutral-900 border-b border-neutral-800 pb-7 pt-7 items-center px-5">
          <View className="relative mb-4">
            <View style={styles.avatarRing}>
              <View className="w-24 h-24 rounded-full bg-red-600 items-center justify-center">
                <Text className="text-white text-4xl font-bold">{AVATAR_LETTERS(user.name)}</Text>
              </View>
            </View>
            <TouchableOpacity className="absolute bottom-0 right-0 bg-neutral-800 w-8 h-8 rounded-full items-center justify-center border-2 border-black">
            <IconSymbol size={16} name="camera" color="#fff" />

            </TouchableOpacity>
          </View>

          <Text className="text-white text-2xl font-bold">{user.name}</Text>
          <Text className="text-neutral-500 text-sm mt-1">@{user.pseudo}</Text>
          <Text className="text-neutral-400 text-sm mt-2 text-center">{user.bio}</Text>

          
        </View>

        {/* Stats */}
        <View className="flex-row gap-2 px-4 py-4">
          {[
            { value: "12", label: "Terrains visités" },
            { value: "3", label: "Clubs suivis" },
            { value: user.license, label: "Licence" },
          ].map((s) => (
            <View key={s.label} className="flex-1 bg-neutral-900 rounded-2xl p-3 items-center border border-neutral-800">
              <Text className="text-red-500 text-xl font-bold">{s.value}</Text>
              <Text className="text-neutral-500 text-xs mt-1 text-center">{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Infos */}
        <Text className="text-neutral-600 text-xs font-bold tracking-widest uppercase px-4 mb-2 mt-1">Informations</Text>
        <View className="mx-4 bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden mb-5">
          <TouchableOpacity className="flex flex-row items-end justify-items-end text-end"
            onPress={() => { setEditForm({ ...user }); setEditModal(true); }}
          >
            <Text className="text-white text-sm font-semibold">Modifier le profil</Text>
          </TouchableOpacity>
          {[
            {label: "Email", value: user.email },
            {label: "Téléphone", value: user.phone },
            { label: "Licence", value: user.license },
          ].map((row, i, arr) => (
            <View key={row.label} className={`flex-row justify-between items-center px-4 py-4 ${i < arr.length - 1 ? "border-b border-neutral-800" : ""}`}>
              <View className="flex-row items-center gap-2">
                <Text className="text-neutral-500 text-sm">{row.label}</Text>
              </View>
              <Text className="text-white text-sm font-medium">{row.value}</Text>
            </View>
          ))}
        </View>

        {/* Préférences */}
        <Text className="text-neutral-600 text-xs font-bold tracking-widest uppercase px-4 mb-2">Préférences</Text>
        <View className="mx-4 bg-neutral-900 rounded-2xl border border-neutral-800 px-4 py-3 mb-5">
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center gap-2">
              <Text className="text-white text-sm">Notifications</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: "#262626", true: "#dc2626" }}
              thumbColor="#fff"
            />
          </View>
        </View>

        {/* Club */}
        <Text className="text-neutral-600 text-xs font-bold tracking-widest uppercase px-4 mb-2">Espace Club</Text>
        <View className="mx-4 rounded-2xl border border-red-900/50 p-5 items-center mb-5" style={{ backgroundColor: "rgba(127,29,29,0.15)" }}>
          <Text className="text-white text-lg font-bold mb-2">Vous gérez un club ?</Text>
          <Text className="text-neutral-400 text-sm text-center leading-5 mb-4">
            Accédez à l&apos;espace club pour gérer vos terrains, créneaux et licenciés.
          </Text>
          <TouchableOpacity className="bg-red-600 rounded-xl px-6 py-3" onPress={() => setClubModal(true)}>
            <Text className="text-white font-bold text-sm">Demander un accès club</Text>
          </TouchableOpacity>
        </View>

        {/* Logout */}
        <TouchableOpacity className="mx-4 border border-neutral-800 rounded-xl py-3 items-center mb-10">
          <Text className="text-red-500 font-semibold">Se déconnecter</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* Modal edit profil */}
      <Modal visible={editModal} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setEditModal(false)}>
        <View className="flex-1 bg-neutral-950">
          <View className="flex-row justify-between items-center px-5 py-4 border-b border-neutral-800">
            <TouchableOpacity onPress={() => setEditModal(false)}>
              <Text className="text-neutral-400 text-base">Annuler</Text>
            </TouchableOpacity>
            <Text className="text-white text-base font-bold">Modifier le profil</Text>
            <TouchableOpacity onPress={handleSave}>
              <Text className="text-red-500 text-base font-bold">Sauvegarder</Text>
            </TouchableOpacity>
          </View>
          <ScrollView className="p-5">
            <View className="items-center mb-6">
              <View className="w-20 h-20 rounded-full bg-red-600 items-center justify-center mb-3">
                <Text className="text-white text-3xl font-bold">{AVATAR_LETTERS(editForm.name)}</Text>
              </View>
              <TouchableOpacity className="bg-neutral-800 border border-neutral-700 px-4 py-2 rounded-xl">
                <Text className="text-red-500 text-sm font-semibold">Changer la photo</Text>
              </TouchableOpacity>
            </View>
            {[
              { label: "Nom complet", key: "name" },
              { label: "Pseudo", key: "pseudo" },
              { label: "Email", key: "email" },
              { label: "Téléphone", key: "phone" },
              { label: "Licence", key: "license" },
              { label: "Bio", key: "bio", multiline: true },
            ].map((field) => (
              <View key={field.key}>
                <Text className="text-neutral-500 text-xs font-semibold mb-1 mt-4">{field.label}</Text>
                <TextInput
                  className="bg-neutral-900 rounded-xl px-4 py-3 text-white text-sm border border-neutral-800"
                  value={(editForm as any)[field.key]}
                  onChangeText={(v) => setEditForm({ ...editForm, [field.key]: v })}
                  placeholderTextColor="#444"
                  multiline={field.multiline}
                  style={field.multiline ? { height: 90, textAlignVertical: "top" } : undefined}
                />
              </View>
            ))}
            <View className="h-10" />
          </ScrollView>
        </View>
      </Modal>

      {/* Modal club */}
      <Modal visible={clubModal} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setClubModal(false)}>
        <View className="flex-1 bg-neutral-950">
          <View className="flex-row justify-between items-center px-5 py-4 border-b border-neutral-800">
            <TouchableOpacity onPress={() => setClubModal(false)}>
              <Text className="text-neutral-400 text-base">Annuler</Text>
            </TouchableOpacity>
            <Text className="text-white text-base font-bold">Accès Club</Text>
            <View className="w-16" />
          </View>
          <ScrollView className="p-5">
            <View className="border border-red-900/40 rounded-2xl p-4 items-center mb-5" style={{ backgroundColor: "rgba(127,29,29,0.2)" }}>
              <Text className="text-4xl mb-2">🏟️</Text>
              <Text className="text-neutral-400 text-sm text-center leading-5">
                Gérez vos terrains, créneaux et accès directement depuis l&apos;application.
              </Text>
            </View>
            {[
              { label: "Nom du club *", value: clubName, onChange: setClubName, placeholder: "Ex: Moto Cross Isbergues" },
              { label: "Email du club *", value: clubEmail, onChange: setClubEmail, placeholder: "contact@monclub.fr" },
            ].map((f) => (
              <View key={f.label}>
                <Text className="text-neutral-500 text-xs font-semibold mb-1 mt-4">{f.label}</Text>
                <TextInput
                  className="bg-neutral-900 rounded-xl px-4 py-3 text-white text-sm border border-neutral-800"
                  value={f.value}
                  onChangeText={f.onChange}
                  placeholder={f.placeholder}
                  placeholderTextColor="#444"
                />
              </View>
            ))}
            <Text className="text-neutral-500 text-xs font-semibold mb-1 mt-4">Message (optionnel)</Text>
            <TextInput
              className="bg-neutral-900 rounded-xl px-4 py-3 text-white text-sm border border-neutral-800"
              value={clubMessage}
              onChangeText={setClubMessage}
              placeholder="Présentez votre club..."
              placeholderTextColor="#444"
              multiline
              style={{ height: 100, textAlignVertical: "top" }}
            />
            <TouchableOpacity className="bg-red-600 rounded-xl py-4 items-center mt-6 mb-10" onPress={handleClubSubmit}>
              <Text className="text-white font-bold text-base">Envoyer la demande</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  avatarRing: {
    padding: 3,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: "#dc2626",
  },
});