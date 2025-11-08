import { Field } from "@/components/form/hooks/Field";
import { TextField } from "@/components/form/TextField";
import { Button } from "@/components/ui/button";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import React from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import useLogin from "./useLogin";

export default function LoginModule() {
  const { loading, handleLogin, setShoPassword, shoPassword, form } =
    useLogin();

  return (
    <View className="bg-white flex-1">
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          className="px-4"
        >
          <View className="flex-row justify-center w-full mb-4">
            <Image
              source={require("@/assets/images/pos.png")}
              resizeMode="contain"
              className="h-32 w-32"
            />
          </View>
          <Text className="text-xl font-bold text-center text-gray-800">
            Selamat Datang
          </Text>
          <Text className="text-base font-medium text-center mb-8 text-gray-5">
            Masuk untuk melanjutkan ke aplikasi
          </Text>

          <View className="mt-8 mb-6">
            <Field<LoginRequest>
              control={form.control}
              name="email"
              label="Email"
              placeholder="Masukkan email"
              keyboardType="email-address"
              component={TextField}
              containerClassName="mb-4"
              rules={{
                required: "Email wajib diisi",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Format email tidak valid",
                },
              }}
            />
            <Field<LoginRequest>
              control={form.control}
              name="password"
              label="Password"
              placeholder="Masukkan password"
              containerClassName="mb-4"
              secureTextEntry={!shoPassword}
              rules={{
                required: "Password wajib diisi",
              }}
              suffix={
                <FontAwesome
                  name={shoPassword ? "eye" : "eye-slash"}
                  color="#000"
                  size={18}
                />
              }
              onPressSuffix={() => setShoPassword(!shoPassword)}
              component={TextField}
            />
          </View>

          <Button
            label="Login"
            disabled={loading || !form.isValid}
            onPress={() => handleLogin()}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
