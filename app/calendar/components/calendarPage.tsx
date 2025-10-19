import { View, Text } from "react-native";
import { weekDays2 } from "../../_store/variables";
import { CalendarList } from 'react-native-calendars';
import { useState } from "react";

export default function CalendarPage() {
  const [selected, setSelected] = useState('2025-06-21');

  return (
    <View > 
      <View className="flex-row justify-between mb-4 px-4">
        {weekDays2.map((day, index) => (
          <Text key={index} className="text-geo text-[18px] font-light opacity-60">{day}</Text>
        ))}
      </View>

        <CalendarList
          onDayPress={day => setSelected(day.dateString)}
          pastScrollRange={100} 
          futureScrollRange={100} 
          scrollEnabled={true}
          showScrollIndicator={true}
          hideArrows={true}
          hideDayNames={true}
          horizontal={false}
          markedDates={{
            [selected]: {
              selected: true,
              disableTouchEvent: true,
              selectedColor: 'orange',
            },
          }}
          renderHeader={(date) => {
            const month = new Date(date).toLocaleString('en-US', { month: 'long' });
            return (
              <Text className="text-geo text-[15px] font-semibold mb-4 mt-2 text-center">
                {month}
              </Text>
            );
          }}
        />
    </View>
  );
}
