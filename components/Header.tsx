import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Header() {
  const today = new Date();

  const date = today.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.greeting}>Hello, Maryam 👋</Text>

        <Text style={styles.title}>Fitness Dashboard</Text>

        <Text style={styles.date}>{date}</Text>
      </View>

      <View style={styles.profile}>
        <Ionicons name="fitness" size={28} color="#F59E0B" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 22,
    paddingHorizontal: 2,
  },
  greeting: {
    color: "#A1A1AA",
    fontSize: 18,
    fontWeight: "500",
    paddingTop: 16,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
    marginTop: 4,
  },

  date: {
    color: "#71717A",
    marginTop: 8,
    fontSize: 15,
    marginBottom: 14,

  },

  profile: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#1F1F1F",
    justifyContent: "center",
    alignItems: "center",
  },
});
