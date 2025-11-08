import React from "react";
import {
  FlatList as RNFlatList,
  FlatListProps as RNFlatListProps,
  StyleProp,
  View,
  ViewStyle,
} from "react-native";

type CustomFlatListProps<ItemT> = Omit<
  RNFlatListProps<ItemT>,
  "renderItem" | "numColumns" | "columnWrapperStyle" | "keyExtractor"
> & {
  data: ItemT[];
  numColumns?: number;
  gap?: number; // jarak antar item (horizontal & vertical)
  keyExtractor?: (item: ItemT, index: number) => string;
  renderItem: (item: ItemT, index: number) => React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
};

/**
 * A reusable, type-safe FlatList wrapper
 * with built-in gap support for grid layouts.
 */
export function FlatList<ItemT>({
  data,
  numColumns = 1,
  gap = 0,
  renderItem,
  keyExtractor,
  containerStyle,
  ...rest
}: CustomFlatListProps<ItemT>) {
  const renderGridItem = ({ item, index }: { item: ItemT; index: number }) => (
    <View
      style={{
        flex: 1,
        marginRight: (index + 1) % numColumns === 0 ? 0 : gap,
        marginBottom: gap,
      }}
    >
      {renderItem(item, index)}
    </View>
  );

  return (
    <RNFlatList
      data={data}
      numColumns={numColumns}
      renderItem={renderGridItem}
      keyExtractor={
        keyExtractor ??
        ((item: any, index) =>
          (item?.id ?? item?.key ?? index).toString())
      }
      contentContainerStyle={[
        {
          paddingBottom: gap,
        },
        containerStyle,
      ]}
      columnWrapperStyle={
        numColumns > 1 ? { justifyContent: "space-between" } : undefined
      }
      showsVerticalScrollIndicator={false}
      {...rest}
    />
  );
}
