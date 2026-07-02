import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

type Props = {
  visible: boolean;
  onClose: () => void;
  onSave: (workout: {
    type: string;
    duration: number;
    calories: number;
  }) => void;
};

const workoutTypes = [
  {
    name: "Running",
    icon: "walk",
    rate: 10,
  },
  {
    name: "Walking",
    icon: "walk-outline",
    rate: 5,
  },
  {
    name: "Cycling",
    icon: "bicycle",
    rate: 8,
  },
  {
    name: "Gym",
    icon: "barbell",
    rate: 7,
  },
  {
    name: "Swimming",
    icon: "water",
    rate: 9,
  },
  {
    name: "Yoga",
    icon: "body",
    rate: 4,
  },
];

export default function AddWorkoutModal({
  visible,
  onClose,
  onSave,
}: Props) {

  const [selectedWorkout, setSelectedWorkout] =
    useState(workoutTypes[0]);

  const [duration, setDuration] = useState("");
    const handleSave = () => {
    if (!duration || Number(duration) <= 0) {
      alert("Please enter a valid duration.");
      return;
    }

    onSave({
      type: selectedWorkout.name,
      duration: Number(duration),
      calories: Number(duration) * selectedWorkout.rate,
    });

    setDuration("");
    setSelectedWorkout(workoutTypes[0]);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>

          <Text style={styles.title}>
            Add Workout
          </Text>

          <Text style={styles.label}>
            Select Workout
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingVertical: 8,
            }}
          >
            {workoutTypes.map((item) => (
              <TouchableOpacity
                key={item.name}
                style={[
                  styles.workoutCard,
                  selectedWorkout.name === item.name &&
                    styles.selectedWorkout,
                ]}
                onPress={() => setSelectedWorkout(item)}
              >
                <Ionicons
                  name={item.icon as any}
                  size={30}
                  color={
                    selectedWorkout.name === item.name
                      ? "#111"
                      : "#F59E0B"
                  }
                />

                <Text
                  style={[
                    styles.workoutText,
                    selectedWorkout.name === item.name && {
                      color: "#111",
                    },
                  ]}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.label}>
            Duration (minutes)
          </Text>

          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="30"
            placeholderTextColor="#777"
            value={duration}
            onChangeText={setDuration}
          />

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
          >
            <Text style={styles.saveText}>
              Save Workout
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={onClose}
          >
            <Text style={styles.cancelText}>
              Cancel
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "flex-end",
  },

  modal: {
    backgroundColor: "#1C1C1E",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
    paddingBottom: 40,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 20,
  },

  label: {
    color: "#A1A1AA",
    fontSize: 15,
    marginBottom: 10,
    marginTop: 8,
  },

  workoutCard: {
    width: 95,
    height: 95,
    borderRadius: 22,
    backgroundColor: "#2A2A2A",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  selectedWorkout: {
    backgroundColor: "#F59E0B",
  },

  workoutText: {
    color: "#FFFFFF",
    marginTop: 10,
    fontWeight: "600",
    fontSize: 13,
  },

  input: {
    backgroundColor: "#2A2A2A",
    borderRadius: 18,
    color: "#FFFFFF",
    fontSize: 18,
    padding: 16,
    marginTop: 8,
    marginBottom: 24,
  },

  saveButton: {
    backgroundColor: "#F59E0B",
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: "center",
  },

  saveText: {
    color: "#111111",
    fontWeight: "700",
    fontSize: 18,
  },

  cancelButton: {
    alignItems: "center",
    marginTop: 18,
  },

  cancelText: {
    color: "#A1A1AA",
    fontSize: 16,
  },
});