import React, { useEffect, useState } from 'react'
import { View, Text, Pressable } from 'react-native'
import useProfileStore from '../../_store/useProfileStore'

export default function Symptoms() {
  const { setValue, physycalEmotionalProblems } = useProfileStore()
  const [tags, setTags] = useState<string[]>(physycalEmotionalProblems)

  useEffect(() => {
    setValue(tags, 'physycalEmotionalProblems')
  }, [tags])


  const selectTag = (tag: string, isActive: boolean) => {
    isActive
      ? setTags(tags.filter(item => item !== tag))
      : setTags([...tags, tag])
  }

  return (
    <View className='flex-row flex-wrap gap-2.5 px-4'>
      {labels.map(item => {
        const isActive = tags.find(i => i === item) ? true : false;
        return (
          <Pressable key={item} onPress={() => selectTag(item, isActive)}>
            <Text
              key={item}
              className={`font-geo text-base font-semibold px-4 py-2.5 border border-gray-400  rounded-full ${isActive ? ' opacity-80 bg-yellow-200' : 'opacity-60'}`}
            >{item}</Text>
          </Pressable>
        )
      })}
    </View>
  )
}

const labels = [
  'Emotional eating',
  'Constipation',
  'Lack of focus or brain fog',
  'Hair loss',
  'Headache',
  'Breast tenderness',
  'Feeling bloated',
  'Bloating',
  'Hot flashes',
  'Low libido',
  'Anxiety',
  'Low energy',
  'Sleep issues',
  'VYO mood',
  'VYO weight',
  'Irritability',
  'Unbalanced appetite',
  'Overweight/Underweight',
]