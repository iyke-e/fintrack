import { View, Text } from "react-native";
import React from "react";
import { ThemedSafeAreaView, ThemedText } from "@/components/ui/Themed";
import Header from "@/components/dashboard/Header";
import BalanceCard from "@/components/dashboard/BalanceCard";
import RecentTranactions from "@/components/dashboard/RecentTranactions";

const DashboardScreen = () => {
  return (
    <ThemedSafeAreaView className="px-6 py-4">
      <Header />
      <BalanceCard />
      <RecentTranactions />
    </ThemedSafeAreaView>
  );
};

export default DashboardScreen;
