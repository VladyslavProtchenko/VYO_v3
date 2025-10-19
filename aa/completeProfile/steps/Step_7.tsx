import { View, Text, ImageBackground, ScrollView, Pressable } from 'react-native'
import React, { useState } from 'react'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import ButtonGradient from '../../_components/ui/ButtonGradient';
import useProfileStore from '../../_store/useProfileStore';
import WheelPicker from '../../_components/Picker';

export default function Step7({ setStep }: { setStep: (step: number) => void }) {
  const { setValue, weight } = useProfileStore()
  const [bodyWeight, setWeight] = useState(weight)
  const [open, setOpen] = useState(false);

  const next = () => {
    setValue(bodyWeight, 'weight')
    setStep(8)
  }

  return (
    <View className='flex-1 bg-white w-full'>
      <ImageBackground source={require('../../../assets/images/step7.png')} resizeMode="cover" className='h-1/4 w-full items-center pt-20' />
      <View className='flex-1 py-6 justify-between'>
        <View>
          <View className=' px-6'>
            <View className='flex-row items-center mb-4 justify-between'>
              <Pressable onPress={() => setStep(6)}>
                <MaterialIcons name="keyboard-backspace" size={24} color="black" />
              </Pressable>
              <Pressable onPress={() => setStep(8)}>
                <Text className='font-geo text-[16px] opacity-60'>Skip</Text>
              </Pressable>
            </View>
            <View className='flex-row items-center mb-4'>
              <Text className='font-archivo text-[52px]'>7</Text>
              <Text className='font-geo text-[16px] opacity-60'> of 9</Text>
            </View>
            <Text className='font-archivo text-[36px] leading-[36px] w-full mb-6'>Weight</Text>
          </View>

          <Pressable onPress={() => setOpen(!open)} className='w-full bg-gray-100 flex-row items-end justify-center py-[6px]'>
            <Text className='font-archivo text-4xl'>{bodyWeight} </Text>
            <Text className='text-[24px] opacity-60 font-thin'>kg</Text>
          </Pressable>
          {open && <WheelPicker 
            items={Array.from({ length: 180 }, (_, index) => index + 1)} 
            value={bodyWeight} 
            onChange={setWeight} 
            height={200}
            label='kg'
          />}
        </View>
        <View className='px-6'>
          <ButtonGradient
            className='mb-10'
            title="Next"
            icon={(<MaterialIcons name="trending-flat" size={28} />)}
            onPress={next}
          />
        </View>
      </View>

    </View>
  )
}