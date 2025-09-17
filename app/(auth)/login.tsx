import { ThemedSafeAreaView, ThemedText } from "@/components/ui/Themed";
import React from "react";
import { ScrollView, View, Pressable } from "react-native";

import Logo from "@/assets/svgs/logo.svg";
import Button from "@/components/ui/Button";
import { ThemedInput } from "@/components/ui/ThemedInput";
import Google from "@/assets/svgs/google.svg";
import { useRouter } from "expo-router";

const LoginScreen = () => {
  const router = useRouter();

  return (
    <ThemedSafeAreaView className="flex-1 px-6 py-8">
      <ScrollView>
        <View className="flex-1">
          <View className="mb-4 items-center">
            <Logo width={80} height={80} />
          </View>

          <View className="mb-10">
            <ThemedText className="text-3xl text-center">
              Welcome Back
            </ThemedText>
          </View>

          <View>
            <Button variant="outline" icon={<Google width={20} height={20} />}>
              Sign in with Google
            </Button>
          </View>

          <View className="flex-row items-center my-10">
            <View className="h-[0.5px] bg-gray-400/40 flex-1" />
            <ThemedText className="px-6">or continue with</ThemedText>
            <View className="h-[0.5px] bg-gray-400/40 flex-1" />
          </View>

          <View className="gap-6">
            <ThemedInput
              type="email"
              label="Email Address"
              placeholder="Enter your email address"
            />
            <View>
              <ThemedInput
                type="password"
                label="Password"
                placeholder="Enter your password"
              />
              <Pressable onPress={() => router.push("/(auth)/forgotpassword")}>
                <ThemedText className="text-right !text-primary mt-2">
                  Forgot Password?
                </ThemedText>
              </Pressable>
            </View>

            <Button className="mt-4">Login</Button>
          </View>
        </View>

        <View className="my-4 flex-row justify-center">
          <ThemedText>Don't have an account? </ThemedText>
          <Pressable onPress={() => router.push("/(auth)/signup")}>
            <ThemedText className="!text-primary">Sign up</ThemedText>
          </Pressable>
        </View>
      </ScrollView>
    </ThemedSafeAreaView>
  );
};

export default LoginScreen;
