import { cn } from "@/utils/tailwind";
import React, { useState } from "react";
import {
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

type TextFieldProps = TextInputProps & {
  label?: string;
  error?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  containerClassName?: string;
  inputClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  onPressSuffix?: () => void;
  style?: ViewStyle;
  inputStyle?: TextStyle;
};

export const TextField: React.FC<TextFieldProps> = ({
  label,
  error,
  prefix,
  suffix,
  placeholder,
  containerClassName,
  inputClassName,
  labelClassName,
  errorClassName,
  onPressSuffix,
  style,
  inputStyle,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View className={cn("w-full", containerClassName)} style={style}>
      {label ? (
        <Text
          className={cn(
            "text-gray-700 dark:text-gray-200 mb-2 font-medium",
            labelClassName
          )}
        >
          {label}
        </Text>
      ) : null}

      <View
        className={cn(
          "flex-row items-center rounded-full border px-3",
          error
            ? "border-red-500 dark:border-red-400"
            : isFocused
              ? "border-indigo-500"
              : "border-gray-300 dark:border-gray-700",
          "bg-white dark:bg-gray-900"
        )}
      >
        {prefix ? <View className="mr-2">{prefix}</View> : null}

        <TextInput
          className={cn(
            "flex-1 text-gray-800 dark:text-gray-100 py-3 text-base h-12",
            inputClassName
          )}
          placeholder={placeholder}
          placeholderTextColor="#888"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="default"
          autoComplete="off"
          textContentType="none"
          importantForAutofill="no"
          nativeID="no-autofill"
          secureTextEntry={props.secureTextEntry ?? false}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
          style={inputStyle}
        />

        {suffix ? (
          <TouchableOpacity
            onPress={onPressSuffix}
            activeOpacity={onPressSuffix ? 0.7 : 1}
            className="ml-2"
          >
            {suffix}
          </TouchableOpacity>
        ) : null}
      </View>

      {error ? (
        <Text
          className={cn(
            "text-red-500 dark:text-red-400 mt-1 text-sm italic",
            errorClassName
          )}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
};
