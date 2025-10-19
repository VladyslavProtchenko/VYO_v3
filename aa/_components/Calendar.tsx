import React, { useState } from 'react';
import { Image, Modal, Pressable, Text, View } from 'react-native';
import DateTimePicker from 'react-native-ui-datepicker';
import dayjs, { Dayjs } from 'dayjs';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface IProps {
  title?: string;
  value: string | null | Dayjs;
  setValue: (date: any) => void;
  className?: string;
  type?: 'year' | 'month' | 'day';
}

export default ({
  title = 'set date',
  value,
  setValue,
  className,
  type = 'day',
}: IProps) => {
  const [open, setOpen] = useState(false);

  return (
    <View className={className}>
      <Pressable
        onPress={() => setOpen(true)}
        className="w-full mb-2 border-b px-2 flex-row items-center justify-between"
      >
        <Text className="text-base font-geo opacity-60">
          {value !== null ? dayjs(value).format('DD MMMM YYYY') : title}
        </Text>
        <Image
          source={require('../../assets/images/icons/calendar.png')}
          className="size-10"
        />
      </Pressable>

      <Modal visible={open} transparent animationType="fade">
        <View className="flex-1 bg-black/50 justify-center items-center">
          <View className="bg-white rounded-2xl p-4 border border-gray-400 w-[90%] max-h-[90%]">
            <View className="flex-row justify-between items-center mb-2">
              <Pressable onPress={() => setOpen(false)}>
                <Ionicons name="close-outline" size={30} color="gray" />
              </Pressable>
            </View>

            <DateTimePicker

              mode="single"
              date={value ? value : dayjs()}
              onChange={(params: any) => setValue(dayjs(params.date).format('YYYY-MM-DD'))}
              maxDate={dayjs()}
              calendarTextStyle={{
                fontSize: 14,
                fontFamily: 'Geologica',
                opacity: 0.8,
              }}
              selectedTextStyle={{
                fontSize: 14,
                fontWeight: '600',
                fontFamily: 'Geologica',
              }}
              selectedItemColor="#FF3B30"
              headerButtonColor="#FF3B30"
              headerButtonsPosition="right"
              dayContainerStyle={{
                width: 40,
                height: 40,
                borderRadius: 25,
                justifyContent: 'center',
                alignItems: 'center',
              }}
              initialView={type}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};
