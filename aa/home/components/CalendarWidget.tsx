import { View, Text } from "react-native";
import CardShadow from "../../_components/ui/CardShadow";
import dayjs from 'dayjs';
import weekday from 'dayjs/plugin/weekday';
import localeData from 'dayjs/plugin/localeData';
import 'dayjs/locale/en';
import { CurrentPhaseInfo } from "../../_store/phase";
import React from "react";
import { calendarWidgetItems, weekDays, widgetColors } from "../../_store/variables";

dayjs.extend(weekday);
dayjs.extend(localeData);
dayjs.locale('en');



export default function CalendarWidget() {
  const { cycleDates, phases, phaseName } = CurrentPhaseInfo();

  const today = dayjs();
  const startOfWeek = dayjs().weekday(0); // Понедельник

  return (
    <CardShadow className="self-start">
      <View className="flex-row gap-2.5">
        {weekDays.map((_, index) => {
          const date = startOfWeek.add(index, 'day');
          const isToday = date.isSame(today, 'day');

          const dayIndexInCycle = cycleDates.findIndex(cycleDate => cycleDate.isSame(date, 'day'));
          const isInCycle = dayIndexInCycle !== -1;

          let color = 'gray';
          let label = null;

          if (isInCycle) {
            const phase = phases.find(p => dayIndexInCycle >= p.start && dayIndexInCycle <= p.end);

            if (phase) {
              const isActivePhase = phase.name === phaseName;
              color = isActivePhase ? phase.color : 'gray';

              if (isActivePhase) {
                const dayOfPhase = dayIndexInCycle - phase.start + 1;
                const totalDays = phase.end - phase.start + 1;
                label = `${dayOfPhase}/${totalDays}`;
              }
            }
          }

          return (
            <View key={index} className="items-center gap-[5px]">
              <Text className="text-xs font-geo opacity-60 font-thin">
                {date.format('D ddd')}
              </Text>

              <View className={`${calendarWidgetItems[color]} ${isToday ? widgetColors[color] : ''}`}>
                <View className={`flex-row items-end justify-center ${date.isAfter(today, 'day') ? 'opacity-20' : ''}`}>
                  {label ? (
                    <>
                      <Text className="text-[14px] font-geo opacity-60 font-light">{label.split('/')[0]}</Text>
                      <Text className="text-[8px] font-geo opacity-60 font-thin mb-1">/{label.split('/')[1]}</Text>
                    </>
                  ) : (
                    <Text className="text-[14px] font-geo opacity-40 font-light">
                      {date.format('D')}
                    </Text>
                  )}
                </View>
              </View>
            </View>
          );
        })}
      </View>
    </CardShadow>
  );
}


