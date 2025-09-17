import { View, Text, Image } from "react-native";
import React from "react";

const Avatar = () => {
  return (
    <View>
      <Image
        source={require("@/assets/images/demouser.jpg")}
        className="h-10 w-10 rounded-full"
      />
    </View>
  );
};

export default Avatar;
