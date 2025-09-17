import { Pressable, View } from "react-native";
import React, { ReactNode } from "react";
import { ThemedText } from "./Themed";

type Variant = "primary" | "outline" | "orange";

interface ButtonProps {
  children: ReactNode;
  textclassName?: string;
  className?: string;
  onPress?: () => void;
  icon?: ReactNode;
  variant?: Variant;
}

const Button = ({
  children,
  onPress,
  textclassName,
  className,
  icon,
  variant = "primary",
}: ButtonProps) => {
  const base = "rounded-full items-center p-4 flex-row justify-center gap-2";

  const variants: Record<Variant, string> = {
    primary: "bg-primary",
    outline: "border border-gray-400/40 bg-transparent",
    orange: "bg-orange-500",
  };

  const textVariants: Record<Variant, string> = {
    primary: "text-white",
    outline: "text-primary dark:text-white",
    orange: "text-white",
  };

  return (
    <Pressable
      className={`${base} ${className} ${variants[variant]}`}
      onPress={onPress}
    >
      {icon ? <View>{icon}</View> : null}
      <ThemedText
        className={`text-lg font-semibold ${textVariants[variant]} ${textclassName}`}
      >
        {children}
      </ThemedText>
    </Pressable>
  );
};

export default Button;
