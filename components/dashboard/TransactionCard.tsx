import { View, Text } from "react-native";
import React, { ReactNode } from "react";
import { ThemedText } from "../ui/Themed";
import {
  Briefcase,
  TrendingUp,
  PiggyBank,
  Coins,
  Utensils,
  ShoppingBag,
  Car,
  HeartPulse,
  Home,
  Gamepad2,
  BookOpen,
  Gift,
  Phone,
  Plane,
  Music,
  CreditCard,
  Receipt,
  DollarSign,
} from "lucide-react-native";

type ItemProp = {
  category: string;
  description: string;
  amount: number;
  type: "income" | "expense";
};

interface TransactionCardProp {
  item: ItemProp;
}

const categoryIcons: Record<string, { icon: ReactNode; bg: string }> = {
  salary: { icon: <Briefcase size={20} color="#166534" />, bg: "bg-green-200" },
  investment: {
    icon: <TrendingUp size={20} color="#15803d" />,
    bg: "bg-emerald-200",
  },
  savings: {
    icon: <PiggyBank size={20} color="#065f46" />,
    bg: "bg-teal-200",
  },
  freelancing: {
    icon: <Coins size={20} color="#92400e" />,
    bg: "bg-yellow-200",
  },
  bonus: { icon: <DollarSign size={20} color="#065f46" />, bg: "bg-lime-200" },

  food: { icon: <Utensils size={20} color="#b91c1c" />, bg: "bg-red-200" },
  shopping: {
    icon: <ShoppingBag size={20} color="#6d28d9" />,
    bg: "bg-purple-200",
  },
  transport: { icon: <Car size={20} color="#1e40af" />, bg: "bg-blue-200" },
  health: {
    icon: <HeartPulse size={20} color="#dc2626" />,
    bg: "bg-pink-200",
  },
  housing: { icon: <Home size={20} color="#7c2d12" />, bg: "bg-orange-200" },
  entertainment: {
    icon: <Gamepad2 size={20} color="#be185d" />,
    bg: "bg-fuchsia-200",
  },
  education: {
    icon: <BookOpen size={20} color="#1d4ed8" />,
    bg: "bg-indigo-200",
  },
  gifts: { icon: <Gift size={20} color="#b45309" />, bg: "bg-amber-200" },
  utilities: {
    icon: <Phone size={20} color="#0369a1" />,
    bg: "bg-sky-200",
  },
  travel: {
    icon: <Plane size={20} color="#0f766e" />,
    bg: "bg-cyan-200",
  },
  music: {
    icon: <Music size={20} color="#9333ea" />,
    bg: "bg-violet-200",
  },
  bills: {
    icon: <CreditCard size={20} color="#334155" />,
    bg: "bg-slate-200",
  },
};

const TransactionCard = ({ item }: TransactionCardProp) => {
  const iconData = categoryIcons[item.category] || {
    icon: <Receipt size={20} color="#374151" />,
    bg: "bg-gray-200",
  };

  return (
    <View className="flex flex-row items-center justify-between ">
      <View className="flex-row gap-4 items-center">
        <View
          className={`w-12 h-12 ${iconData.bg} items-center justify-center rounded-md`}
        >
          {iconData.icon}
        </View>
        <ThemedText
          className="text-base text-black dark:text-white w-40"
          ellipsizeMode="tail"
          numberOfLines={1}
        >
          {item.description}
        </ThemedText>
      </View>

      {/* Amount */}
      <Text
        className={`${
          item.type === "income"
            ? "text-green-600 dark:text-green-400"
            : "text-red-600 dark:text-red-400"
        } font-medium`}
      >
        {item.type === "income" ? "+" : "-"}${item.amount}
      </Text>
    </View>
  );
};

export default TransactionCard;
