# Fitness Tracker App

A modern and interactive Fitness Tracker App built with **React Native**, **TypeScript**, and **Expo**. The application enables users to log daily workouts, monitor calories burned, track workout duration, and view their daily fitness progress through a clean and intuitive dashboard.

---

## Features

- Dashboard displaying daily fitness statistics
- Log workouts through an interactive modal
- Multiple workout types (Running, Walking, Cycling)
- Automatic calorie calculation based on workout type and duration
- Track total workout time
- Count daily workouts
- Daily goal progress tracking
- Responsive and modern dark-themed UI
- Floating action button for quick workout logging

---

## Technologies Used

- React Native
- TypeScript
- Expo
- Expo Router
- React Hooks
- Ionicons
- VS Code

---

## Project Structure

```text
CodeAlpha_FitnessTracker/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   └── index.tsx
│   └── _layout.tsx
│
├── assets/
│
├── components/
│   ├── ui/
│   │   ├── AddWorkoutModal.tsx
│   │   ├── Header.tsx
│   │   ├── StatCard.tsx
│   │   └── WorkoutCard.tsx
│   │
│   ├── themed-text.tsx
│   └── themed-view.tsx
│
├── constants/
│   └── theme.ts
│
├── data/
│   └── workouts.ts
│
├── hooks/
│
├── screenshots/
│   ├── add_workout.png
│   ├── dashboard.png
│   ├── updated_dashboard.png
│   └── workouts.png
│
├── package.json
├── app.json
├── tsconfig.json
└── README.md
```

---

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/maryamsakhawat09/CodeAlpha_FitnessTracker.git
```

2. Navigate to the project folder:

```bash
cd CodeAlpha_FitnessTracker
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npx expo start
```

---

## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Add Workout
![Add Workout](screenshots/add_workout.png)

### Workout Options
![Workout Logged](screenshots/workouts.png)

### Updated Dashboard
![Updated Dashboard](screenshots/updated_dashboard.png)

---

## Future Improvements

- User authentication
- Weekly and monthly workout statistics
- Progress charts and graphs
- Goal customization
- Exercise categories and filtering
- Workout history
- Notifications and reminders
- Integration with Google Fit or Apple Health
- Dark and light theme support
- Local database using SQLite or Firebase

---

## Author

**Maryam Sakhawat**

Electrical Engineering Student at NED University

Developed as part of the **CodeAlpha Mobile App Development Internship**.