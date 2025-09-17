import { ThemedSafeAreaView, ThemedText } from "@/components/ui/Themed";
import React from "react";
import { ScrollView, Text, View, Pressable } from "react-native";

import Logo from "@/assets/svgs/logo.svg";
import Button from "@/components/ui/Button";
import { ThemedInput } from "@/components/ui/ThemedInput";
import Google from "@/assets/svgs/google.svg";
import { useRouter } from "expo-router";

const SignupScreen = () => {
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
              Create an Account
            </ThemedText>
          </View>

          <View>
            <Button variant="outline" icon={<Google width={20} height={20} />}>
              Sign up with Google
            </Button>
          </View>

          <View className="flex-row items-center my-10">
            <View className="h-[0.5px] bg-gray-400/40 flex-1" />
            <ThemedText className="px-6">or continue with</ThemedText>
            <View className="h-[0.5px] bg-gray-400/40 flex-1" />
          </View>

          <View className="gap-6">
            <ThemedInput
              type="text"
              label="Full Name"
              placeholder="Enter Full Name"
            />
            <ThemedInput
              type="email"
              label="Email Address"
              placeholder="Enter your email address"
            />
            <ThemedInput
              type="password"
              label="Password"
              placeholder="Enter Password"
            />

            <ThemedText className="leading-6 ">
              By selecting Register below, I agree to{" "}
              <Text className="text-primary">
                Terms of Services and Privacy Policy
              </Text>
            </ThemedText>

            <Button className="mt-4">Register</Button>
          </View>
        </View>

        <View className="my-4 flex-row justify-center">
          <ThemedText>Have an account? </ThemedText>
          <Pressable onPress={() => router.push("/(auth)/login")}>
            <Text className="text-primary">Log in</Text>
          </Pressable>
        </View>
      </ScrollView>
    </ThemedSafeAreaView>
  );
};

export default SignupScreen;
