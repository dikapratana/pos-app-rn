import { FlatList } from "@/components/ui/flat-list";
import Header from "@/components/ui/header";
import { Image } from "expo-image";
import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import useHome from "./useHome";

export default function HomeScreen() {
  const { product } = useHome();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <Header />
      <View className="p-4">
        <FlatList
          data={product?.data ?? []}
          numColumns={2}
          gap={16}
          renderItem={(item) => (
            <View
              className="bg-white shadow-lg rounded-xl overflow-hidden"
              style={{ overflow: "hidden" }}
            >
              <View className="bg-neutral-50">
                <Image
                  source={{ uri: item.image }}
                  placeholder={require("@/assets/images/default-image.jpg")}
                  style={{ width: "100%", height: 100 }}
                  contentFit="cover"
                  placeholderContentFit="cover"
                  transition={300}
                />
              </View>
              <View className="px-4 py-2">
                <Text className="text-sm font-semibold text-neutral-800">{item.name}</Text>
              </View>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}
