import { View, Text, ImageBackground, ScrollView, Pressable } from 'react-native'
import React, { useState } from 'react'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import ButtonGradient from '../../_components/ui/ButtonGradient';
import useProfileStore from '../../_store/useProfileStore';

export default function Step5({ setStep }: { setStep: (step: number) => void }) {
  const { setValue, flow } = useProfileStore()
  const [tag, setTag] = useState(flow)

  const next = () => {
    setValue(tag, 'flow')
    setStep(6)
  }

  return (
    <View className='flex-1 bg-white w-full'>
      <ImageBackground source={require('../../../assets/images/step5.png')} resizeMode="cover" className='h-1/3 w-full items-center pt-20' />
      <View className='justify-between flex-1 p-6'>
        <View>
          <View className='flex-row items-center mb-4 justify-between '>
            <Pressable onPress={() => setStep(4)}>
              <MaterialIcons name="keyboard-backspace" size={24} color="black" />
            </Pressable>
            <Pressable onPress={() => setStep(6)}>
              <Text className='font-geo text-[16px] opacity-60'>Skip</Text>
            </Pressable>

          </View>
          <View className='flex-row items-center mb-4'>
            <Text className='font-archivo text-[52px]'>5</Text>
            <Text className='font-geo text-[16px] opacity-60'> of 9</Text>
          </View>
          <Text className='font-archivo text-[36px] leading-[36px] w-full mb-6'>What is flow?</Text>
          <View className='flex-row flex-wrap gap-2.5'>
            {labels.map(item => {

              return (
                <Pressable onPress={() => setTag(item)} key={item}>
                  <Text
                    key={item}
                    className={`font-geo text-base font-semibold px-4 py-2.5 border rounded-full ${tag === item ? ' opacity-100 bg-yellow-200' : 'opacity-60'}`}
                  >{item}</Text>
                </Pressable>
              )
            })}
          </View>
        </View>

        <ButtonGradient
          className='mb-10'
          title="Next"
          icon={(<MaterialIcons name="trending-flat" size={28} />)}
          onPress={next}
        />
      </View>

    </View>
  )
}
const labels = [
  'Heavy',
  'Light',
  'Medium',
  'Spotting',
]