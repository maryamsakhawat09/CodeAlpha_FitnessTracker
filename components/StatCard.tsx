import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
};

export default function StatCard({
  title,
  value,
  icon,
  color,
}: Props) {
  return (
    <View style={styles.card}>
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: color + "20" },
        ]}
      >
        <Ionicons
          name={icon}
          size={20}
          color={color}
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.value}>
          {value}
        </Text>

        <Text style={styles.title}>
          {title}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#1C1C1E",
    borderRadius: 18,
    padding: 14,
    margin: 5,

    flexDirection: "row",
    alignItems: "center",

    minHeight: 82,

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 4,
  },

  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
  },

  textContainer: {
    marginLeft: 12,
    flex: 1,
  },

  value: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
  },

  title: {
    color: "#A1A1AA",
    fontSize: 12,
    marginTop: 2,
  },
});