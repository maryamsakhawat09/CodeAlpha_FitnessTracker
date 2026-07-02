import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  workout: string;
  duration: number;
  calories: number;
  icon: keyof typeof Ionicons.glyphMap;
  onDelete: () => void;
};

export default function WorkoutCard({
  workout,
  duration,
  calories,
  icon,
  onDelete,
}: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.leftSection}>
        <View style={styles.iconContainer}>
          <Ionicons name={icon} size={28} color="#F59E0B" />
        </View>

        <View style={styles.info}>
          <Text style={styles.title}>{workout}</Text>

          <View style={styles.row}>
            <Ionicons name="time-outline" size={16} color="#9CA3AF" />

            <Text style={styles.detail}>{duration} min</Text>
          </View>

          <View style={styles.row}>
            <Ionicons name="flame" size={16} color="#F97316" />

            <Text style={styles.detail}>{calories} kcal</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
        <Ionicons name="trash-outline" size={22} color="#EF4444" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1C1C1E",
    borderRadius: 24,
    padding: 18,
    marginBottom: 18,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 6,
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#2B2B2E",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  info: {
    flex: 1,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },

  detail: {
    color: "#A1A1AA",
    marginLeft: 8,
    fontSize: 15,
  },

  deleteButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#2B2B2E",
    justifyContent: "center",
    alignItems: "center",
  },
});
