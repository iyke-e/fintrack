import { View, Text, StyleSheet } from "react-native";
import { ThemedText } from "../ui/Themed";
import { ArrowDown, ArrowUp } from "lucide-react-native";

export default function BalanceCard() {
  return (
    <View className="bg-cardBg shadow dark:bg-cardBgDark gap-8 rounded-2xl mt-4 p-6">
      <View className="gap-2">
        <ThemedText className="opacity-50">Total Balance</ThemedText>
        <ThemedText className="text-4xl font-semibold">N 50,000 </ThemedText>
      </View>

      <View className={"flex-row gap-6 flex-wrap justify-between"}>
        <View>
          <View className="flex-row gap-2  items-center">
            <View className="bg-green-500 rounded-full justify-center items-center w-5 h-5">
              <ArrowDown color={"white"} height={12} />
            </View>
            <ThemedText className="text-lg opacity-50">Income </ThemedText>
          </View>
          <ThemedText className="text-2xl font-semibold">N1,999,999</ThemedText>
        </View>
        <View>
          <View className="flex-row gap-2  items-center">
            <View className="bg-red-500 rounded-full justify-center items-center w-5 h-5">
              <ArrowUp color={"white"} height={12} />
            </View>
            <ThemedText className="text-lg opacity-50">Expenses </ThemedText>
          </View>
          <ThemedText className="text-2xl font-semibold">N9,999,999</ThemedText>
        </View>
      </View>
    </View>
  );
}
