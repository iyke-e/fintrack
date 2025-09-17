import { View, Text, Pressable } from "react-native";
import React from "react";
import { ThemedText } from "../ui/Themed";
import TransactionCard from "./TransactionCard";

const recentransactions = [
  {
    category: "salary",
    description: "Monthly Salary from work",
    amount: 6000,
    type: "income",
  },
  {
    category: "shopping",
    description: "New shoes purchase",
    amount: 120,
    type: "expense",
  },
  {
    category: "transport",
    description: "Uber ride to office",
    amount: 15,
    type: "expense",
  },
] as const;

const RecentTransactions = () => {
  return (
    <View className="mt-10">
      <View className="flex-row justify-between mb-6 items-center">
        <ThemedText className="text-2xl font-semibold">
          Recent Transactions
        </ThemedText>
        <Pressable>
          <Text className="text-green-600 dark:text-green-400">See all</Text>
        </Pressable>
      </View>

      <View className="gap-6">
        {recentransactions.map((item, index) => (
          <TransactionCard key={index} item={item} />
        ))}
      </View>
    </View>
  );
};

export default RecentTransactions;
