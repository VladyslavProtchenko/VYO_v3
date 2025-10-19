import { View, Text, ImageBackground, ScrollView, Pressable, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import ButtonGradient from '../../_components/ui/ButtonGradient';
import useProfileStore from '../../_store/useProfileStore';
import { typography } from '../../../styles/globalStyles';
import Number from '../../_components/ui/Number';

const flowItems = [
  'Medium',
  'Moderately elevated',
  'Heavy / Clots',
  'Light / Spotting',
]

const isRegularItems = [
  'Regular period',
  'Irregular period',
  'Amenorrhea / long delays',
]

export default function Step4({ goNext }: { goNext: () => void }) {
  const { setValue, flow, isRegularPeriod } = useProfileStore()
  const [isRegular, setIsRegular] = useState<string>(isRegularPeriod)
  const [flowState, setFlowState] = useState<string>(flow)

  const next = () => {
    setValue(flowState, 'flow')
    setValue(isRegular, 'isRegularPeriod')
    goNext()
  }
    return (
      <View style={styles.container}>
        <Number number="4" />
        <Text style={[typography.h1, styles.title]}>Is your period regular?</Text>
        <Text style={[typography.subtitle, { marginBottom: 16 }]}>What is your flow?</Text>
        
        <View style={[styles.tagsContainer, { marginBottom: 32 }]}>
          {flowItems.map(item => {
            const isActive = flowState === item
            return (
              <Pressable key={item} onPress={() => setFlowState(item)}>
                <Text
                  style={[
                    typography.p,
                    styles.tag,
                    isActive ? styles.tagActive : styles.tagInactive
                  ]}
                >{item}</Text>
              </Pressable>
            )
          })}
        </View>

        <Text style={[typography.subtitle, { marginBottom: 16 }]}>Is your period regular?</Text>
        
        <View style={styles.tagsContainer}>
          {isRegularItems.map(item => {
            const isActive = isRegular === item
            return (
              <Pressable key={item} onPress={() => setIsRegular(item)}>
                <Text
                  style={[
                    typography.p,
                    styles.tag,
                    isActive ? styles.tagActive : styles.tagInactive
                  ]}
                >{item}</Text>
              </Pressable>
            )
          })}
        </View>
  
        <View style={styles.buttonContainer}>
          <ButtonGradient
            disabled={flowState === '' || isRegular === ''}
            title="Next"
            icon={(<MaterialIcons color={flowState === '' || isRegular === '' ? '#999999' : '#000000'} name="arrow-forward" size={26} />)}
            onPress={next}/>
        </View>
      </View>
    )
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: 'white',
      width: '100%',
      paddingHorizontal: 16, // p-6
    },
  
    title: {
      width: '100%',
      marginBottom: 24, // mb-6
    },
    subtitle: {
      fontFamily: 'ArchivoBlack',
      fontSize: 20, // text-[20px]
      width: '100%',
      marginBottom: 8, // mb-2
    },
    tagsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10, // gap-2.5
    },
    tag: {
      paddingHorizontal: 16, // px-4
      paddingVertical: 10, // py-2.5
      borderWidth: 1,
      borderRadius: 24, // rounded-full
      borderColor: '#E7E8ED', // border-gray-400
    },
    tagActive: {
      backgroundColor: '#FEF08A', // bg-yellow-200
    },
    tagInactive: {
      backgroundColor: 'transparent',
    },
    buttonContainer: {
      marginTop: 'auto',
      marginVertical: 40, // my-10
    },
  });