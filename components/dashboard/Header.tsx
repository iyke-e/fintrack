import { View, Text } from "react-native";
import React from "react";
import Avatar from "../ui/Avatar";
import { ThemedText } from "../ui/Themed";
import { Bell } from "lucide-react-native";

const Header = () => {
  return (
    <View className="justify-between flex-row items-center">
      <View className={"flex-row gap-2 items-center"}>
        <Avatar />
        <ThemedText>Hello, Shelly</ThemedText>
      </View>
      <Bell color={"white"} />
    </View>
  );
};

export default Header;
