import { View, Text, ImageBackground, ScrollView, Pressable } from 'react-native'
import React, { useEffect, useState } from 'react'
import ButtonGradient from '../../_components/ui/ButtonGradient';
import Calendar from '../../_components/Calendar';
import Select from '../../_components/Select';
import useProfileStore from '../../_store/useProfileStore';
import dayjs from 'dayjs';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

function getAge(birthDateString: string): number {
  const birthDate = dayjs(birthDateString);
  const today = dayjs();

  return today.diff(birthDate, 'year');
}
export default function Step1({ setStep, navigation }: { setStep: (step: number) => void, navigation: any }) {
  const { setValue, birthDate, startMenstruation, menstruationDuration, cycleDuration } = useProfileStore()

  const [year, setYear] = useState(birthDate);
  const [menstruationDate, setMenstruationDate] = useState(startMenstruation);
  const [menstrDuration, setMenstrDuration] = useState(menstruationDuration);
  const [cycle, setCycle] = useState(cycleDuration);

  const next = () => {
    console.log(year, 'year___xxxx')
    console.log(menstruationDate, 'menstruationDate___xxxx')
    setValue(year, 'birthDate')
    setValue(getAge(year!), 'age')
    setValue(menstruationDate,'startMenstruation')
    setValue(menstrDuration,'menstruationDuration')
    setValue(cycle,'cycleDuration')
    setStep(2)
  }
  useEffect(() => {
    console.log(menstrDuration, 'menstrDuration')
  }, [menstrDuration])

  console.log(year, 'year')
  return (
    <View className='flex-1 bg-white w-full'>
      <ImageBackground source={require('../../../assets/images/step1.png')} resizeMode="cover" className='h-1/5 w-full items-center pt-20' />
      <ScrollView className='p-6 pb-10'>
        <View className='flex-row items-center mb-4 justify-between pt-6'>
          <Pressable onPress={() => navigation.goBack()}>
            <MaterialIcons name="keyboard-backspace" size={24} color="black" />
          </Pressable>
          <Pressable onPress={() => setStep(2)}>
            <Text className='font-geo text-[16px] opacity-60'>Skip</Text>
          </Pressable>

        </View>
        <View className='flex-row items-center mb-4'>
          <Text className='font-archivo text-[52px]'>1</Text>
          <Text className='font-geo text-[16px] opacity-60'> of 9</Text>
        </View>
        <Text className='font-archivo text-[36px] leading-[36px] w-full mb-6'>Share for better care</Text>
        <Text className='font-archivo text-[20px] w-full mb-1'>How old are you?</Text>
        <Text className='font-geo text-[12px] opacity-60 font-light mb-6'>no matter your age, we know you're always fantastic ;)</Text>

        <Calendar
          className='mb-6'
          value={year}
          setValue={setYear}
          title="Birth Date"
          type={'year'}
        />
        <Text className='font-archivo text-[20px] w-full mb-6'>Your cycle</Text>
        <Calendar
          className='mb-6'
          value={menstruationDate}
          setValue={setMenstruationDate}
          title="Start of last menstruation"
        />
        <Text className=''>Menstruation duration</Text>
        <Select
          className='mb-6'
          value={menstrDuration}
          setValue={setMenstrDuration}
          values={Array.from({ length: 16 }, (_, i) => i + 1)}
        />
        <Text className=''>Cycle duration</Text>
        <Select
          className='mb-10'
          value={cycle}
          setValue={setCycle}
          values={Array.from({ length: 51 }, (_, i) => i + 10)}
        />
        <ButtonGradient
          title="Next"
          className='mb-[50px]'
          icon={(<MaterialIcons name="trending-flat" size={28} />)}
          onPress={next}
        />
      </ScrollView>
    </View>
  )
}

export function getCurrentCycleDates(startDate: string, cycleLength: number) {
  const start = dayjs(startDate);
  return Array.from({ length: cycleLength }, (_, i) => start.add(i, 'day'));
}