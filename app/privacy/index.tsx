import { View, Text, ImageBackground, Pressable, StyleSheet } from 'react-native'
import React from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../_types/types';
import ButtonRounded from '../_components/ui/ButtonRounded';
import { typography } from '../../styles/globalStyles';

type Props = NativeStackScreenProps<RootStackParamList, 'Privacy'>;

export default function Privacy({ navigation }: Props) {

  return (
    <View style={styles.container}>
      <ImageBackground 
        source={require('../../assets/images/flower.png')} 
        resizeMode="cover" 
        style={styles.backgroundImage}
      >
        <View style={styles.content}>
          <Text style={[typography.h1, styles.title]}>We respect your privacy </Text>
          <Text style={[typography.p, styles.text]}>VYO doesn't collect or sale any personal data.</Text>
          <Text style={[typography.p, styles.text]}>Your data is kept safely on your device and your personal iCloud storage. By accepting you agree to our privacy policy.</Text>
          <Pressable onPress={() => navigation.navigate('Welcome')}>
            <Text style={[typography.p, styles.linkText]}>Learn more</Text>
          </Pressable>
          <ButtonRounded
            type='black'
            title='I accept'
            onPress={() => navigation.navigate('CompleteProfile')}
          />
        </View>
      </ImageBackground>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1, // h-full
    width: '100%', // w-full
    alignItems: 'center',
    paddingTop: 160, // pt-40
  },
  content: {
    paddingVertical: 40, // py-10
    paddingHorizontal: 16, // px-4
    width: '100%',
    justifyContent: 'flex-end',
    flex: 1,
  },
  title: {
    color: 'white',
    marginBottom: 16, // mb-4
  },
  text: {
    color: 'white',
    marginBottom: 12, // mb-3
  },
  linkText: {
    color: 'white',
    textDecorationLine: 'underline',
    fontWeight: '600',
    marginBottom: 40, // mb-10
  },
});