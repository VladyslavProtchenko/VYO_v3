import { View, Text, ImageBackground, ScrollView, Pressable } from 'react-native'
import React, { useState } from 'react'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import ButtonGradient from '../../_components/ui/ButtonGradient';
import useProfileStore from '../../_store/useProfileStore';
import WheelPicker from '../../_components/Picker';


export default function Step8({ setStep }: { setStep: (step: number) => void }) {
  const { setValue, height } = useProfileStore()
  const [open, setOpen] = useState(false);
  const [bodyHeight, setHeight] = useState(height)

  const next = () => {
    setValue(bodyHeight, 'height')
    setStep(9)
  }
  return (
    <View className='flex-1 bg-white w-full'>
      <ImageBackground source={require('../../../assets/images/step7.png')} resizeMode="cover" className='h-1/4 w-full items-center pt-20' />

      <View className='flex-1 py-6 justify-between'>
        <View>
          <View className=' px-6'>
            <View className='flex-row items-center mb-4 justify-between'>
              <Pressable onPress={() => setStep(7)}>
                <MaterialIcons name="keyboard-backspace" size={24} color="black" />
              </Pressable>
              <Pressable onPress={() => setStep(9)}>
                <Text className='font-geo text-[16px] opacity-60'>Skip</Text>
              </Pressable>
            </View>
            <View className='flex-row items-center mb-4'>
              <Text className='font-archivo text-[52px]'>8</Text>
              <Text className='font-geo text-[16px] opacity-60'> of 9</Text>
            </View>
            <Text className='font-archivo text-[36px] leading-[36px] w-full mb-6'>Height</Text>
          </View>

          <Pressable onPress={() => setOpen(!open)} className='w-full bg-gray-100 flex-row items-end justify-center py-[6px]'>
            <Text className='font-archivo text-4xl'>{bodyHeight} </Text>
            <Text className='text-[24px] opacity-60 font-thin'>cm</Text>
          </Pressable>
          {open && 
          <WheelPicker 
            items={Array.from({ length: 220 }, (_, index) => index + 1)} 
            value={bodyHeight} 
            onChange={setHeight} 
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