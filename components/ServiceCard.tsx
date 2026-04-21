import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Service } from "../constants/services";

type Props = {
  service: Service;
};

export default function ServiceCard({ service }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleArea}>
          <Text style={styles.cardTitle}>{service.name}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{service.category}</Text>
          </View>
        </View>
        <View style={styles.iconBox}>
          <Feather name={service.icon} size={20} color="#3B52B4" />
        </View>
      </View>

      <Text style={styles.cardDescription}>{service.description}</Text>

      <View style={styles.cardFooter}>
        <View style={styles.phoneRow}>
          <Feather name="phone" size={14} color="#1B3FA6" />
          <Text style={styles.phoneText}>{service.phone}</Text>
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            router.push({
              pathname: "/service-details",
              params: { id: service.id },
            })
          }
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>Mais Informações</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  cardTitleArea: {
    flex: 1,
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1A1A2E",
    marginBottom: 6,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#EEF2FF",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#3B52B4",
    letterSpacing: 0.5,
  },
  iconBox: {
    width: 44,
    height: 44,
    backgroundColor: "#EEF2FF",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  cardDescription: {
    fontSize: 14,
    color: "#4B4F6B",
    lineHeight: 21,
    marginBottom: 16,
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  phoneText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1B3FA6",
  },
  button: {
    backgroundColor: "#1B3FA6",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
});
