import { TextInput, TextInputProps, View } from "react-native";
import { useState } from "react";
import { Pressable } from "react-native";
import { Eye, EyeOff } from "lucide-react-native";
import { ThemedText } from "./Themed";

interface ThemedInputProps extends TextInputProps {
  className?: string;
  label: string;
  placeholder?: string;
  type?: "text" | "email" | "password" | "number";
}

export function ThemedInput({
  className = "",
  type = "text",
  label = "",
  placeholder = "",
  ...props
}: ThemedInputProps) {
  const [secure, setSecure] = useState(type === "password");

  return (
    <View>
      <ThemedText className="mb-2">{label}</ThemedText>
      <View className="relative w-full">
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={"gray"}
          className={`w-full  border border-gray-300/40  text-text  rounded-xl dark:text-textDark px-6 py-4 ${className}`}
          keyboardType={
            type === "email"
              ? "email-address"
              : type === "number"
                ? "numeric"
                : "default"
          }
          secureTextEntry={secure}
          autoCapitalize={type === "email" ? "none" : "sentences"}
          {...props}
        />

        {type === "password" && (
          <Pressable
            onPress={() => setSecure(!secure)}
            className="absolute right-3 top-3"
          >
            {secure ? (
              <EyeOff size={20} color="#888" />
            ) : (
              <Eye size={20} color="#888" />
            )}
          </Pressable>
        )}
      </View>
    </View>
  );
}
