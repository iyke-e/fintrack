import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Slot, useRouter } from "expo-router";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import DashboardScreen from "./dashboard";
import StatsScreen from "./stats";
import AddExpenseScreen from "./addexpense";
import ProfileScreen from "./profile";
import TransactionScreen from "./transaction";
import { useColorScheme } from "nativewind";
import {
  ChartNoAxesCombined,
  CircleUserRound,
  History,
  LayoutDashboard,
  Plus,
  SquarePlus,
} from "lucide-react-native";

const Tab = createBottomTabNavigator();

export default function AppLayout() {
  const { colorScheme } = useColorScheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#00BEC4",
        tabBarLabelStyle: {
          marginTop: 2,
        },
        tabBarIconStyle: {
          marginTop: 4,
        },
        tabBarStyle: {
          height: 74,
          backgroundColor: colorScheme === "dark" ? "#121212" : "#ffffff",
          elevation: 0,
          borderTopWidth: 0,
        },
      }}
    >
      {/* Dashboard Tab */}
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <LayoutDashboard color={focused ? "#00BEC4" : "gray"} />
          ),
        }}
      />

      <Tab.Screen
        name="Transaction"
        component={TransactionScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <History color={focused ? "#00BEC4" : "gray"} />
          ),
        }}
      />

      {/* Stats Tab */}
      <Tab.Screen
        name="Add"
        component={AddExpenseScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="bg-primary justify-center mb-4 items-center rounded-full h-16 w-16">
              <Plus color={"white"} />
            </View>
          ),
          tabBarLabel: () => null,
        }}
      />

      <Tab.Screen
        name="Stats"
        component={StatsScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <ChartNoAxesCombined color={focused ? "#00BEC4" : "gray"} />
          ),
        }}
      />

      {/* Stats Tab */}

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <CircleUserRound color={focused ? "#00BEC4" : "gray"} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 70,
    backgroundColor: "#fff",
    borderTopWidth: 0,
    elevation: 0,
  },

  centerButtonText: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },
});
