import { Text, TextProps, View, ViewProps } from "react-native";
import {
  SafeAreaView,
  SafeAreaViewProps,
} from "react-native-safe-area-context";

interface ThemedTextProps extends TextProps {
  className?: string;
}

export function ThemedText({ className = "", ...props }: ThemedTextProps) {
  return (
    <Text className={`text-text dark:text-textDark ${className}`} {...props} />
  );
}

interface ThemedSafeAreaViewProps extends SafeAreaViewProps {
  className?: string;
}

export function ThemedSafeAreaView({
  className = "",
  ...props
}: ThemedSafeAreaViewProps) {
  return (
    <SafeAreaView
      className={`bg-background flex-1 bg- dark:bg-backgroundDark ${className}`}
      {...props}
    />
  );
}
