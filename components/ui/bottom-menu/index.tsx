import { Colors } from '@/constants/colors';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function BottomMenu({ state, descriptors, navigation, tabs }: BottomMenuProps) {
  return (
    <View className="bg-white rounded-2xl flex-row justify-around items-center shadow-xl h-16 border border-neutral-50">
      {tabs.map((tab, index) => {
        const isFocused = state.index === index;

        const onPress = () => {
          if (!isFocused) navigation.navigate(tab.name);
        };

        return (
          <TouchableOpacity
            key={tab.name}
            onPress={onPress}
            className="flex-1 items-center"
          >
            <Icon
              name={isFocused ? (tab.activeIcon || tab.icon) : tab.icon}
              size={24}
              color={isFocused ? Colors.primary[1] : '#9CA3AF'}
            />
            <Text className={`text-xs ${isFocused ? Colors.primary[1] : 'text-gray-400'}`}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

