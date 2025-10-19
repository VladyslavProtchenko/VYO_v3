import { View, Text, ImageBackground, ScrollView, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import ButtonRounded from '../_components/ui/ButtonRounded';
import Input from '../_components/ui/Input';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../_types/types';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

type Props = NativeStackScreenProps<RootStackParamList, 'EmailLogin'>;


export default function EmailLogin({ navigation }: Props) {

    const [emailAddress, setEmailAddress] = React.useState('')
    const [password, setPassword] = React.useState('')

    return (
        <View className='flex-1 bg-white w-full'>
            <ImageBackground source={require('../../assets/images/login.png')} resizeMode="cover" className='h-1/4 w-full items-center pt-20'>
                {/* <Image width={50} height={50} source={require('@/assets/images/Logo.png')} className='w-[48px] h-[47px]' /> */}
            </ImageBackground>
            <ScrollView className='p-6'>
                <Text className='font-archivo text-[36px] leading-[36px] w-full mb-6'>Welcome back, dear</Text>

                <View className='gap-6 mb-[50px]'>
                    <Input
                        type='email_address'
                        placeholder='Email'
                        value={emailAddress}
                        onChange={setEmailAddress}
                    />

                    <Input
                        type='password'
                        placeholder='Password'
                        value={password}
                        onChange={setPassword}
                        isPassword={true}
                    />
                </View>
                <View className='gap-4'>
                    <TouchableOpacity onPress={() => navigation.navigate('EmailResetPassword')}>
                        <Text className='text-[18px] font-geo font-thin text-center'>Forgot password</Text>
                    </TouchableOpacity>
                    <Text className='text-[18px] font-geo font-thin text-center'>or</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('EmailRegistration')}>
                        <Text className='text-[16px] font-[500] text-blue-700 underline text-center mb-6'>Sign up</Text>
                    </TouchableOpacity>
                    <ButtonRounded
                        title='Login'
                        icon={(<MaterialIcons name="trending-flat" size={28} color="white" />)}
                        type='black'
                        onPress={() => navigation.navigate('Intro')}
                        iconLeft={false}
                    />

                </View>

            </ScrollView>
        </View>
    )
}