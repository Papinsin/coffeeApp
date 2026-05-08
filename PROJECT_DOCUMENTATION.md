# CoffeeApp Documentation

## Overview

`CoffeeApp` is a React application built with Vite that helps users track coffee and caffeine consumption over time. The app uses Firebase Authentication for user sign-up/login and Firebase Firestore to store per-user coffee entries.

The main idea is to let users record coffee drinks, track cost, monitor estimated caffeine levels, and review recent drinking history.

## How the site works

1. When the app starts, `main.jsx` renders the `App` component inside `AuthProvider`.
2. `AuthProvider` listens for Firebase authentication state changes with `onAuthStateChanged`.
3. If a user is signed in, the app loads their saved coffee data from Firestore and stores it in `globalData`.
4. The main UI is rendered inside `Layout`, showing the hero section, the coffee form, and conditional statistics/history components.
5. If a user attempts to add a coffee entry before signing in, the app opens a modal with authentication controls.
6. Authenticated users can submit new coffee entries, which are saved to both local React state and Firestore.
7. The `Stats` and `History` components derive aggregated information from the saved coffee history.

## Firebase

The app connects to Firebase using `src/firebase.js`.

- `firebaseConfig` values are loaded from environment variables in `.env`.
- `db` is a Firestore instance.
- `auth` is the Firebase Authentication instance.

### Authentication and data flow

- `AuthContext.jsx` provides:
  - `globalUser` - current Firebase user object
  - `globalData` - the user's coffee history from Firestore
  - `signUp(email, password)` and `logIn(email, password)` for authentication
  - `logOut()` to sign the user out and clear local state
  - `setGlobalData()` to update the cached coffee history

- When a user logs in, `AuthProvider` loads their Firestore document from `users/{uid}`.
- Coffee entries are stored as a map keyed by timestamp values.

## App structure

### `src/App.jsx`

This is the app entry component and renders:

- `Layout` - app frame and header/footer
- `Hero` - top marketing section
- `CoffeeForm` - entry form for new coffee consumption records
- `Stats` and `History` - only when the user is authenticated and there is saved data

`App.jsx` also reads global auth state via `useAuth()` and controls whether stats/history appear.

### `src/conponents/Authentification.jsx`

This component renders the login/sign-up form inside a modal.

Key behaviors:

- Toggles between login and registration mode with local state `isRegistration`
- Collects `email` and `password`
- Validates basic input before calling Firebase auth methods
- Uses `signUp` or `logIn` from `AuthContext`
- Calls `handleClosingModal()` after successful authentication

### `src/conponents/CoffeForm.jsx`

This is the main form where users add coffee entries.

It includes:

- A coffee type selector from `coffeeOptions`
- Optional expanded list for "Other" coffee types
- Inputs for cost, hours ago, and minutes ago
- A submit button that either opens authentication modal or writes data

When submitted with a signed-in user:

- It computes a timestamp from the selected time offset
- Builds a new entry with `name`, `caffeine`, and `cost`
- Updates `globalData` in context
- Persists the new entry to Firestore under `users/{uid}` using `setDoc(..., { merge: true })`

### `src/conponents/Hero.jsx`

A simple marketing section that introduces the app and highlights benefits:

- coffee tracking
- caffeine level measurement
- cost and addiction quantification

It also includes an informational note about caffeine half-life.

### `src/conponents/Layout.jsx`

This component provides page structure and top-level navigation.

Features:

- Header with app title and login/logout button
- Footer with a link to the author GitHub page
- Modal opening logic for the authentication dialog
- Renders `children` inside the main content area

### `src/conponents/Modal.jsx`

A reusable portal modal that renders its children into the DOM element with id `portal`.

- Uses `ReactDOM.createPortal`
- Closes when the underlay is clicked
- Prevents closing when clicking inside `.modal-content`

### `src/conponents/Stats.jsx`

Displays caffeine and cost statistics from `globalData`.

It calculates and renders:

- current estimated caffeine level
- status label (low, moderate, high)
- daily caffeine average
- average number of coffees per day
- daily cost
- total cost
- a top-3 coffee table using `getTopThreeCoffees`

### `src/conponents/History.jsx`

Renders a quick history summary of coffee entries.

For each stored timestamp, it:

- computes `timeSinceConsumption(...)`
- determines the original caffeine amount for that coffee type
- calculates the remaining caffeine currently in the body
- displays a tooltip-style summary on each entry icon

## Utility modules

### `src/utils/index.js`

This module contains constants and helper functions used throughout the app.

- `coffeeOptions` - list of coffee/drink types and their caffeine amounts
- `statusLevels` - label and styling metadata for caffeine impact levels
- `coffeeConsumptionHistory` - sample or fallback history data set
- `calculateCurrentCaffeineLevel(historyData)` - computes remaining caffeine using a 5-hour half-life model
- `getCaffeineAmount(coffeeName)` - returns caffeine amount by coffee name
- `getTopThreeCoffees(historyData)` - returns the top 3 most frequently consumed drinks
- `timeSinceConsumption(utcMilliseconds)` - formats elapsed time since a timestamp
- `calculateCoffeeStats(coffeeConsumptionHistory)` - computes average daily caffeine, daily cost, average coffees, and total cost for all history entries

## Running the app

From the `project` directory:

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal to use the app.

## Notes

- The app depends on Firebase environment variables, so create a `.env` file with your Firebase credentials.
- Users must sign in before entries are saved to Firestore.
- History and stats only appear after authentication and once data exists.
