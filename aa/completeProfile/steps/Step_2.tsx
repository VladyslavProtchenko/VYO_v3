import { View, Text, Pressable } from 'react-native'
import React, { useState } from 'react'
import ButtonGradient from '../../_components/ui/ButtonGradient';
import useProfileStore from '../../_store/useProfileStore';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

export default function Step2({ setStep }: { setStep: (step: number) => void }) {
  const { setValue, cycleIssues } = useProfileStore()
  const [tags, setTags] = useState<string[]>(cycleIssues)

  const next = () => {
    setValue(tags, 'cycleIssues')
    setStep(3)
  }


  const labels = [
    'Irregular period',
    'Duration varies',
    'Heavy bleeding',
    'Missed periods',
    'PMS',
    'Spotting between cycles',
    'Fibroids',
    'Vaginal dryness',
    'Endometriosis',
    'Polycystic ovary syndrome',
    'Pelvic pain',
    'Infertility',
  ]

  const selectTag = (tag: string, isActive: boolean) => {
    isActive
      ? setTags(tags.filter(item => item !== tag))
      : setTags([...tags, tag])

  }

  return (
    <View className='flex-1 bg-white w-full'>
      <View>
        <View className='justify-between min-h-screen p-6 pt-[50px]'>
          <View>
            <View className='flex-row items-center mb-4 justify-between '>
              <Pressable onPress={() => setStep(1)}>
                <MaterialIcons name="keyboard-backspace" size={24} color="black" />
              </Pressable>
              <Pressable onPress={() => setStep(3)}>
                <Text className='font-geo text-[16px] opacity-60'>Skip</Text>
              </Pressable>

            </View>
            <View className='flex-row items-center mb-4'>
              <Text className='font-archivo text-[52px]'>2</Text>
              <Text className='font-geo text-[16px] opacity-60'> of 9</Text>
            </View>
            <Text className='font-archivo text-[36px] leading-[36px] w-full mb-6'>Cycle & Reproductive Health</Text>
            <Text className='font-archivo text-[20px] w-full mb-2'>Tag if relevalnt</Text>
            <View className='flex-row flex-wrap gap-2.5 py-3'>
              {labels.map(item => {
                const isActive = tags.find(i => i === item) ? true : false;
                return (
                  <Pressable key={item} onPress={() => selectTag(item, isActive)}>
                    <Text
                      key={item}
                      className={`font-geo text-base font-semibold px-4 py-2.5 border rounded-full ${isActive ? ' opacity-100 bg-yellow-200' : 'opacity-60'}`}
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
    </View>
  )
}