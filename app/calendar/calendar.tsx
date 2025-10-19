import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, ScrollView, SafeAreaView, Image } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import useProfileStore from '../_store/useProfileStore';
import { CurrentPhaseInfo } from '../_store/phase';
import CardShadow from '../_components/ui/CardShadow';
import ButtonGradient from '../_components/ui/ButtonGradient';
import Symptoms from './components/Symptoms';
import CalendarPage from './components/calendarPage';

export default function Calendar() {
  const { name } = useProfileStore();
  const [isCalendar, setIsCalendar] = useState(true);
  const phase = CurrentPhaseInfo();
  const [containerWidth, setContainerWidth] = useState(0);

  const labelImage = phase.phaseName === 'menstrual'
    ? require('../../assets/images/icons/pi1.png')
    : phase.phaseName === 'follicular'
    ? require('../../assets/images/icons/pi2.png')
    : phase.phaseName === 'ovulation'
    ? require('../../assets/images/icons/pi3.png')
    : require('../../assets/images/icons/pi4.png');

  const translateX = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const toggleTab = () => {
    setIsCalendar((prev) => !prev);
    translateX.value = withTiming(isCalendar ? containerWidth * 0.5-8 : 0, { duration: 300 });
  };

  return (
    <SafeAreaView className="bg-white">
      <View className="py-6  min-h-screen">
        <View className="px-4">          
          <View className="flex-row gap-1.5 my-4 ">
            <Image source={labelImage} style={{ width: 24, height: 24 }} />
            <Text className="text-xl font-bold">Today’s Your Day, {name}</Text>
          </View>

          <CardShadow 
            className='w-[100%] mx-auto  rounded-[38px] !p-0 mb-6 '
            // @ts-ignore
            onLayout={(event:any) => {
              const width = event.nativeEvent.layout.width;
              setContainerWidth(width);
            }}
          >
            <Pressable onPress={toggleTab} style={{ flexDirection: 'row', justifyContent: 'space-around', position: 'relative', padding: 6 }}>
              
              {/* Animated Button */}
              <Animated.View style={[{ position: 'absolute', top: 6, left: 6, width: '50%', height: 40 }, animatedStyle]}>
                <ButtonGradient title="" className="!w-full !h-full" />
              </Animated.View>

              <Text className={`text-geo font-semibold text-base p-[9px] ${!isCalendar && 'opacity-60'}`}>Calendar</Text>
              <Text className={`text-geo font-semibold text-base p-[9px] ${isCalendar && 'opacity-60'}`}>Symptoms</Text>
            </Pressable>
          </CardShadow>
        </View>
        {isCalendar ? <CalendarPage /> : <Symptoms />}
      </View>
    </SafeAreaView>
  );
}
