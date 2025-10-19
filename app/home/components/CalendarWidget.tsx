import { View, Text, StyleSheet } from "react-native";
import CardShadow from "../../_components/ui/CardShadow";
import dayjs from 'dayjs';
import weekday from 'dayjs/plugin/weekday';
import localeData from 'dayjs/plugin/localeData';
import 'dayjs/locale/en';
import { CurrentPhaseInfo } from "../../_store/phase";
import React from "react";
import { calendarWidgetItems, weekDays, widgetColors } from "../../_store/variables";
import { typography } from "../../../styles/globalStyles";

dayjs.extend(weekday);
dayjs.extend(localeData);
dayjs.locale('en');

const getColorStyle = (color: string) => {
  const colorMap: Record<string, any> = {
    gray: 'grayCircle',
    red: 'redCircle',
    pink: 'pinkCircle',
    yellow: 'yellowCircle',
    green: 'greenCircle',
  };
  const styleName = colorMap[color];
  return styleName ? styles[styleName as keyof typeof styles] : styles.grayCircle;
};

const getTodayStyle = (color: string) => {
  const todayMap: Record<string, any> = {
    gray: 'grayToday',
    red: 'redToday',
    pink: 'pinkToday',
    yellow: 'yellowToday',
    green: 'greenToday',
  };
  const styleName = todayMap[color];
  return styleName ? styles[styleName as keyof typeof styles] : styles.grayToday;
};

export default function CalendarWidget() {
  const { cycleDates, phases, phaseName } = CurrentPhaseInfo();

  const today = dayjs();
  const startOfWeek = dayjs().weekday(0); // Понедельник

  return (
    <CardShadow style={styles.container}>
      <View style={styles.weekContainer}>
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
            <View key={index} style={styles.dayContainer}>
              <Text style={[typography.p, styles.dayLabel]}>
                {date.format('D ddd')}
              </Text>

              <View style={[
                styles.dayCircle,
                getColorStyle(color),
                isToday && getTodayStyle(color)
              ]}>
                <View style={[
                  styles.dayContent,
                  date.isAfter(today, 'day') && styles.futureDay
                ]}>
                  {label ? (
                    <>
                      <Text style={[typography.p, styles.dayNumber]}>{label.split('/')[0]}</Text>
                      <Text style={[typography.p, styles.dayFraction]}>/{label.split('/')[1]}</Text>
                    </>
                  ) : (
                    <Text style={[typography.p, styles.dayNumber]}>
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

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
  },
  weekContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  dayContainer: {
    alignItems: 'center',
    gap: 5,
  },
  dayLabel: {
    fontSize: 12,
    opacity: 0.6,
    fontWeight: '300',
  },
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayContent: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  futureDay: {
    opacity: 0.2,
  },
  dayNumber: {
    fontSize: 14,
    opacity: 0.6,
    fontWeight: '300',
  },
  dayFraction: {
    fontSize: 8,
    opacity: 0.6,
    fontWeight: '300',
    marginBottom: 1,
  },
  // Gray circle styles
  grayCircle: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  grayToday: {
    backgroundColor: '#E5E7EB',
  },
  // Red circle styles
  redCircle: {
    borderWidth: 2,
    borderColor: '#F87171',
  },
  redToday: {
    backgroundColor: '#F87171',
  },
  // Pink circle styles
  pinkCircle: {
    borderWidth: 2,
    borderColor: '#F472B6',
  },
  pinkToday: {
    backgroundColor: '#F472B6',
  },
  // Yellow circle styles
  yellowCircle: {
    borderWidth: 2,
    borderColor: '#FBBF24',
  },
  yellowToday: {
    backgroundColor: '#FBBF24',
  },
  // Green circle styles
  greenCircle: {
    borderWidth: 2,
    borderColor: '#34D399',
  },
  greenToday: {
    backgroundColor: '#34D399',
  },
});
