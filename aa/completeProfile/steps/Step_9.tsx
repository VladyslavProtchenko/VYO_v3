import { View, Text, ImageBackground, ScrollView, Pressable } from 'react-native'
import React, { useState } from 'react'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import ButtonGradient from '../../_components/ui/ButtonGradient';
import useProfileStore from '../../_store/useProfileStore';
import { goals } from '../../_store/variables';

export default function Step9({ setStep, navigation }: { setStep: (step: number) => void, navigation: any }) {
  const { setValue, goal } = useProfileStore()
  const [type, setType] = useState<number>(goal)

  const next = () => {
    setValue(type, 'goal')
    setValue(true, 'finished')
    navigation.navigate('Home')
  }
  return (
    <View className='flex-1 bg-white w-full'>
      <ImageBackground source={require('../../../assets/images/step9.png')} resizeMode="cover" className='h-1/5 w-full items-center pt-20' />
      <View className='flex-1 p-6 justify-between'>
        <View>
          <View className='flex-row items-center mb-4 justify-between'>
            <Pressable onPress={() => setStep(8)}>
              <MaterialIcons name="keyboard-backspace" size={24} color="black" />
            </Pressable>
            <Pressable onPress={() => navigation.navigate('Home')}>
              <Text className='font-geo text-[16px] opacity-60'>Skip</Text>
            </Pressable>
          </View>

          <View className='flex-row items-center mb-4'>
            <Text className='font-archivo text-[52px]'>9</Text>
            <Text className='font-geo text-[16px] opacity-60'> of 9</Text>
          </View>
          <Text className='font-archivo text-[36px] leading-[36px] w-full mb-[50px]'>Your goal</Text>

          <View className='flex-row flex-wrap '>
            {goals.map((item) => (

              <Pressable onPress={() => setType(item.id)} key={item.label} className='flex-row justify-between w-full items-center'>
                <View className='flex-row items-center'>
                  <Text className={`font-geo  text-base ${type !== item.id && 'opacity-60'}`}>{item.label}</Text>
                </View>
                <View
                  className={
                    `size-[50px] items-center justify-center  ${item.id === type
                      ? 'border-2 rounded-full opacity-100'
                      : (item.id === 1 && type !== 2) || (item.id === 4 && type !== 5) || (item.id === 2 && type === 1) || (item.id === 3 && type === 5)
                        ? 'border-b opacity-60'
                        : 'opacity-60'
                    }`
                  }>
                  <Text className='font-geo text-base'>{item.id}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
        <ButtonGradient
          className='mb-10'
          title="Get my protocol 💛"
          icon={(<MaterialIcons name="trending-flat" size={28} />)}
          onPress={next}
        />
      </View>

    </View>
  )
}
