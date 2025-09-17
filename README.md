# FinTrack 📈

FinTrack is a modern, intuitive personal expense tracker designed for young professionals and students. It empowers users to take control of their finances by simplifying the process of logging, categorizing, and visualizing their spending habits. With a focus on a clean, professional aesthetic and robust features, FinTrack aims to make financial management accessible and engaging.

---

## ✨ Key Features

- **Secure Authentication**: Users can easily sign up or log in using their email and password, or via Google Sign-In, powered by Supabase. Your financial data is kept private and secure.
- **Expense Logging**: Effortlessly add new expenses with a title, amount, category, and date.
- **Categorization**: Organize your spending into predefined categories like Food, Transport, Bills, Shopping, and more. _(Ability to add custom categories planned for future versions)._
- **Comprehensive Dashboard**: Get an immediate overview of your financial health with a summary of total spending for the month and a visual breakdown of expenses by category.
- **Transaction List**: View all your recorded expenses in a clear, scrollable list, complete with category icons and dates.
- **Edit & Delete Expenses**: Easily modify or remove any recorded transaction to keep your records accurate.
- **Visual Reports**: Understand your spending trends with interactive charts, including line graphs for weekly/monthly spending and pie charts for category breakdowns.
- **Data Persistence**: All your expense data is securely stored locally and synchronized with your Supabase account, ensuring your data is available across devices and safe.

---

## 🛠️ Tech Stack

- **Mobile Framework**: React Native (powered by Expo CLI for faster development and easier setup)
- **State Management**: Redux Toolkit (for efficient, predictable global state management)
- **Backend & Auth**: Supabase (PostgreSQL database, Authentication, Realtime capabilities)
- **Navigation**: React Navigation (for seamless screen transitions and routing)
- **Data Visualization**: React Native Gifted Charts (for interactive and attractive charts)
- **Local Storage**: AsyncStorage (for caching and offline access)
- **Styling**: Native styling with a focus on a clean, minimalist, and modern UI.

---

## 🚀 Getting Started

Follow these steps to set up **FinTrack** on your local machine.

### Prerequisites

- Node.js installed (version 14 or higher recommended).
- Expo CLI installed globally:

```bash
npm install -g expo-cli
```

# Installation

Clone the repository:

git clone https://github.com/your-username/FinTrack.git

Navigate to the project directory:

cd FinTrack

Install project dependencies:

npm install

Note: If you encounter issues with native dependencies, you might need to run npx pod-install after npm install if you were using React Native CLI, but for Expo, npm install should suffice.

# Running the Application

Start the Expo development server:

npm start

# or

expo start

Run on your device or simulator:

Physical Device: Download the Expo Go app from your device's app store (iOS App Store or Google Play Store). Scan the QR code displayed in your terminal or browser using the Expo Go app.

Emulator/Simulator: Press i in the terminal to run on an iOS simulator or a to run on an Android emulator.

# 📚 Project Structure

FinTrack/
├── assets/ # Static assets like images, fonts
├── src/
│ ├── components/ # Reusable UI components
│ ├── navigation/ # React Navigation setup (stacks, tabs)
│ ├── screens/ # Main app screens (Dashboard, AddExpense, Auth, etc.)
│ ├── state/ # Redux Toolkit store, slices, actions
│ ├── utils/ # Helper functions, constants, API clients
│ └── App.js # Root component and navigation container
├── .gitignore # Files/folders to ignore in Git
├── App.json # Expo configuration file
├── babel.config.js # Babel configuration
├── package.json # Project dependencies and scripts
└── README.md # This file

# 📈 Future Features & Roadmap

Custom Categories: Allow users to create and manage their own expense categories.

Advanced Filtering & Search: Implement robust filtering by date range, category, and a search bar to quickly find specific transactions.

Budgeting Tools: Set spending limits for categories and track progress against budgets.

Data Export: Enable users to export their expense data as PDF or CSV files for further analysis or record-keeping.

Push Notifications: Implement reminders for logging daily expenses or alerts for nearing budget limits.

Multi-currency Support: Allow users to track expenses in different currencies.

# 🤝 Contributing

Contributions are welcome! If you'd like to contribute to FinTrack, please follow these guidelines:

Fork the repository.

Create a new branch for your feature or bug fix (e.g., feature/add-custom-categories or fix/login-bug).

Make your changes and ensure your code is well-formatted and includes comments where necessary.

Test your changes thoroughly.

Commit your changes with clear and concise commit messages.

Open a Pull Request detailing your changes.

# 📜 License

This project is licensed under the MIT License – see the LICENSE.md file for details.
