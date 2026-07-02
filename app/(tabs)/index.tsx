import React, { useMemo, useState } from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import AddWorkoutModal from "../../components/AddWorkoutModal";
import Header from "../../components/Header";
import StatCard from "../../components/StatCard";
import WorkoutCard from "../../components/WorkoutCard";

type Workout = {
  id: string;
  type: string;
  duration: number;
  calories: number;
};

const workoutIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
  Running: "walk",
  Walking: "walk",
  Cycling: "bicycle",
  Gym: "barbell",
  Swimming: "water",
  Yoga: "body",
};

export default function HomeScreen() {
  const [modalVisible, setModalVisible] = useState(false);

  const [workouts, setWorkouts] = useState<Workout[]>([]);

  const addWorkout = (workout: {
    type: string;
    duration: number;
    calories: number;
  }) => {
    const newWorkout: Workout = {
      id: Date.now().toString(),
      ...workout,
    };

    setWorkouts((prev) => [newWorkout, ...prev]);
  };

  const deleteWorkout = (id: string) => {
    setWorkouts((prev) => prev.filter((item) => item.id !== id));
  };

  const totalCalories = useMemo(() => {
    return workouts.reduce((sum, item) => sum + item.calories, 0);
  }, [workouts]);

  const totalDuration = useMemo(() => {
    return workouts.reduce((sum, item) => sum + item.duration, 0);
  }, [workouts]);

  const totalWorkouts = workouts.length;
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={workouts}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <Header />

            <View style={styles.statsRow}>
              <StatCard
                title="Calories"
                value={`${totalCalories} kcal`}
                icon="flame"
                color="#F59E0B"
              />

              <StatCard
                title="Workout Time"
                value={`${totalDuration} min`}
                icon="time"
                color="#84CC16"
              />
            </View>

            <View style={styles.statsRow}>
              <StatCard
                title="Workouts"
                value={`${totalWorkouts}`}
                icon="barbell"
                color="#38BDF8"
              />

              <StatCard
                title="Goal"
                value={`${Math.min(workouts.length * 20, 100)}%`}
                icon="trophy"
                color="#EAB308"
              />
            </View>

            <Text style={styles.sectionTitle}>Today's Workouts</Text>
          </>
        }
        renderItem={({ item }) => (
          <WorkoutCard
            workout={item.type}
            duration={item.duration}
            calories={item.calories}
            icon={workoutIcons[item.type]}
            onDelete={() => deleteWorkout(item.id)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No workouts added yet.</Text>
        }
        contentContainerStyle={{
          paddingBottom: 120,
        }}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      >
        <Ionicons name="add" size={32} color="#111111" />
      </TouchableOpacity>

      <AddWorkoutModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={addWorkout}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111111",
    paddingHorizontal: 20,
    paddingTop: 35,
  },

  statsRow: {
    flexDirection: "row",
    marginBottom: 10,
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
    marginTop: 28,
    marginBottom: 18,
    marginLeft: 6,
  },
  emptyText: {
    color: "#777777",
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
  },

  fab: {
    position: "absolute",
    right: 27,
    bottom: 50,
    width: 60,
    height: 60,
    borderRadius: 32.5,
    backgroundColor: "#F59E0B",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,

    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },
});
