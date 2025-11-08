import { TextField } from '@/components/form/TextField';
import { Colors } from '@/constants/colors';
import React from 'react';
import { Platform, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const APPBAR_HEIGHT = 56;
const STATUSBAR_HEIGHT =
  Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 44;

export default function Header({ title, onBack, rightIcon, onRightPress }: HeaderProps) {
  return (
    <View
      className="flex-row items-center justify-between px-4 bg-white"
      style={{
        // paddingTop: STATUSBAR_HEIGHT,
        // height: STATUSBAR_HEIGHT + APPBAR_HEIGHT,
      }}
    >
      <View className="flex-row items-center flex-1">
        {onBack && (
          <TouchableOpacity onPress={onBack} style={{ marginRight: 12 }}>
            <Icon name="arrow-back" size={24} color="#1F2937" />
          </TouchableOpacity>
        )}

        {title && (
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={{ fontSize: 18, fontWeight: 'bold', color: '#1F2937', maxWidth: '30%', marginRight: 8 }}
          >
            {title}
          </Text>
        )}

        <View style={{ flex: 1 }}>
          <TextField inputClassName="h-10" prefix={<Icon name="search" color={Colors.neutral[400]} size={20} />} />
        </View>
      </View>

        <TouchableOpacity onPress={onRightPress} style={{ marginLeft: 12 }}>
          <Icon name="cart" size={24} color={Colors.neutral[400]} />
        </TouchableOpacity>
    </View>
  );
}
