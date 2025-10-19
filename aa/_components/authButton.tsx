import React from 'react';
import ButtonRounded from './ui/ButtonRounded';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import IonIcons from 'react-native-vector-icons/Ionicons';

export default function AuthButton({ type, onPress }: { type: 'apple' | 'google', onPress: () => void }) {

  return (
    <ButtonRounded
      title={
        type === 'google'
          ? 'Continue with Google'
          : 'Continue with Apple'
      }
      icon={
        type === 'google'
          ? (<IonIcons name="logo-google" size={24} color="black" />)
          : (<IonIcons name="logo-apple" size={24} color="black" />)
      }
      type='white'
      onPress={onPress}
      iconLeft={true}
    />
  )
}