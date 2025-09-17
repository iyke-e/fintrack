# FinTrack Project Brief

## Goal

A mobile application that helps users effortlessly track, categorize, and visualize their daily expenses.

## Core Features (MVP)

- **Authentication:** Users can sign up, log in, and log out using Supabase. This will ensure each user's data is private and secure.
- **Expense Management:** Users can add a new expense with a **title**, **amount**, **category**, and **date**.
- **Persistent Storage:** Expense data is saved locally so it persists even when the app is closed.
- **Dashboard View:** A summary screen that displays a list of all expenses.
- **Expense Editing:** Users can edit or delete existing expense entries.

---

## Technical Stack

- **Framework:** React Native (Expo CLI)
- **State Management:** Redux Toolkit
- **Authentication & Backend:** **Supabase**
- **Persistence:** AsyncStorage (for a local cache, if needed) or a direct connection to Supabase.
- **Data Visualization:** React Native Gifted Charts
- **Navigation:** React Navigation
- **Styling:** React Native standard styling or a component library (TBD)

---

## Data Structure

The app will store expenses in an array of objects. Each expense object will now also be linked to a user's ID.

```json
[
  {
    "id": "unique-id-1",
    "user_id": "supabase-user-id",
    "title": "Coffee",
    "amount": 5.5,
    "category": "Food",
    "date": "2025-09-10T12:00:00Z"
  }
  // ... more expense objects
]
```

## 🗺️ Navigation Flow

- **Authentication Screens:** Screens for **Sign Up**, **Log In**, and a **Welcome** screen after successful login.
- **Dashboard Screen:** Displays the main list of expenses.
- **Add Expense Screen:** Contains the form to input new expense details.
- **Stats Screen:** Will show charts and visualizations (to be built later).

---

## 🚀 Future Features

- **Advanced Filtering:** Filter expenses by date range or category.
- **PDF/CSV Export:** Export expense data for personal records.
- **Push Notifications:** Reminders to log daily expenses.
