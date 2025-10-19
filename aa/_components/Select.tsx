import React, { useState } from 'react';
import { FlatList, Modal, Pressable, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface IProps {
  title?: string;
  value: string | number | null;
  setValue: (value: any) => void;
  className?: string;
  values: (string | number)[];
}

export default function CustomPicker({
  title = 'Select option',
  value,
  setValue,
  values,
  className,
}: IProps) {
  const [modalVisible, setModalVisible] = useState(false);

  const selectItem = (item: string | number) => {
    setValue(item);
    setModalVisible(false);
  };

  return (
    <View className={className}>
      <Pressable
        onPress={() => setModalVisible(true)}
        className="w-full mb-2 border-b border-gray-300 px-2 py-2 pr-4 flex-row items-center justify-between"
      >
        <Text className="text-base font-geo text-gray-500">
          {value !== null ? String(value) : title}
        </Text>
        <Ionicons name="chevron-down" size={24} color="gray" />
      </Pressable>

      <Modal visible={modalVisible} transparent animationType="fade">
        <View className="flex-1 bg-black/50 justify-center items-center">
          <View className="bg-white rounded-2xl p-5 w-[90%] max-h-[40%]">
            <Text className="text-lg font-bold mb-4 text-center">{title}</Text>

            <FlatList
              data={values}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <Pressable
                  className="py-3 border-b border-gray-200 items-center"
                  onPress={() => selectItem(item)}
                >
                  <Text className="text-base text-gray-800">{item}</Text>
                </Pressable>
              )}
            />

            <Pressable
              onPress={() => setModalVisible(false)}
              className="mt-4 px-4 py-3 bg-gray-200 rounded-xl items-center"
            >
              <Text className="text-base font-semibold">Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}
