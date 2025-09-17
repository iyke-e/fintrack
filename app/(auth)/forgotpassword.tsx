import { ThemedSafeAreaView, ThemedText } from "@/components/ui/Themed";
import React from "react";
import { ScrollView, View, Pressable } from "react-native";

import Logo from "@/assets/svgs/logo.svg";
import Button from "@/components/ui/Button";
import { ThemedInput } from "@/components/ui/ThemedInput";
import { useRouter } from "expo-router";

const ForgotPasswordScreen = () => {
  const router = useRouter();

  return (
    <ThemedSafeAreaView className="flex-1 px-6 py-8">
      <ScrollView>
        <View className="flex-1">
          {/* Logo */}
          <View className="mb-12 items-center">
            <Logo width={80} height={80} />
          </View>

          {/* Header */}
          <View className="mb-10">
            <ThemedText className="text-3xl ">Reset Password</ThemedText>
            <ThemedText className=" text-gray-500 mt-2">
              Enter your email and we’ll send you instructions
            </ThemedText>
          </View>

          {/* Email Input */}
          <View className="gap-6">
            <ThemedInput
              type="email"
              label="Email Address"
              placeholder="Enter your email address"
            />

            <Button className="mt-4">Send Reset Link</Button>
          </View>
        </View>

        {/* Back to login */}
        <View className="my-6 flex-row justify-center">
          <ThemedText>Remembered your password? </ThemedText>
          <Pressable onPress={() => router.push("/(auth)/login")}>
            <ThemedText className="!text-primary">Log in</ThemedText>
          </Pressable>
        </View>
      </ScrollView>
    </ThemedSafeAreaView>
  );
};

export default ForgotPasswordScreen;
