import { services } from "@/constants/services";
import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
    Linking,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function ServiceDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const service = services.find((s) => s.id === id);

  if (!service) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.errorText}>Serviço não encontrado.</Text>
      </SafeAreaView>
    );
  }

  const handleCall = () => {
    Linking.openURL(`tel:${service.phone.replace(/\D/g, "")}`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F6FA" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Feather name="arrow-left" size={22} color="#1A1A2E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Perto de Você</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroIconBox}>
          <Feather name={service.icon} size={40} color="#3B52B4" />
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>{service.category}</Text>
        </View>

        <Text style={styles.serviceTitle}>{service.name}</Text>
        <Text style={styles.serviceDescription}>{service.description}</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionLabel}>Contato</Text>
        <TouchableOpacity
          style={styles.phoneRow}
          onPress={handleCall}
          activeOpacity={0.7}
        >
          <Feather name="phone" size={16} color="#1B3FA6" />
          <Text style={styles.phoneText}>{service.phone}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.callButton}
          onPress={handleCall}
          activeOpacity={0.85}
        >
          <Text style={styles.callButtonText}>Ligar Agora</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F6FA",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: "#F5F6FA",
  },
  backButton: {
    width: 36,
    alignItems: "flex-start",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1A1A2E",
    letterSpacing: 0.3,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: "center",
  },
  heroIconBox: {
    width: 80,
    height: 80,
    backgroundColor: "#EEF2FF",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
    marginBottom: 16,
  },
  badge: {
    backgroundColor: "#EEF2FF",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#3B52B4",
    letterSpacing: 0.5,
  },
  serviceTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1A1A2E",
    textAlign: "center",
    marginBottom: 14,
  },
  serviceDescription: {
    fontSize: 15,
    color: "#4B4F6B",
    lineHeight: 24,
    textAlign: "center",
    marginBottom: 24,
  },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "#E8EAEF",
    marginBottom: 24,
  },
  sectionLabel: {
    alignSelf: "flex-start",
    fontSize: 13,
    fontWeight: "600",
    color: "#9CA3BF",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  phoneRow: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 28,
  },
  phoneText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1B3FA6",
  },
  callButton: {
    width: "100%",
    backgroundColor: "#1B3FA6",
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
  },
  callButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  errorText: {
    fontSize: 16,
    color: "#4B4F6B",
    textAlign: "center",
    marginTop: 40,
  },
});
