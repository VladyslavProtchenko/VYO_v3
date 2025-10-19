import React, { useEffect } from 'react';
import { View, Text, ImageBackground, ScrollView, Pressable, Touchable, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../_types/types';
import AuthButton from '../_components/authButton';
import ButtonRounded from '../_components/ui/ButtonRounded';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import useProfileStore from '../_store/useProfileStore';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function Login({ navigation }: Props) {

    return (
        <View className='flex-1 bg-white w-full'>
            <ImageBackground source={require('../../assets/images/welcome.png')} resizeMode="cover" className='h-1/3 w-full items-center pt-20' />
            <ScrollView className='p-6'>
                <Text className='font-archivo text-[36px] leading-[36px] w-1/2 mb-1'>Reinvent Your Health</Text>
                <Text className='font-geo text-[16px]  mb-[50px] opacity-60'>Track cycle, get tips, and let's create your PERSONALIZED PROTOCOL💛</Text>
                <View className='gap-4'>
                    <ButtonRounded
                        title='Continue with Email'
                        icon={(<MaterialIcons name="email" size={24} color="white" />)}
                        type='black'
                        onPress={() => navigation.navigate('EmailLogin')}
                        iconLeft={true}
                    />
                    <AuthButton type='google' onPress={() => navigation.navigate('Intro')} />
                    <AuthButton type='apple' onPress={() => navigation.navigate('Intro')} />

                    <Pressable className='text-[16px] w-full flex flex-row items-center justify-center font-[500]  mb-6' onPress={() => navigation.navigate('EmailRegistration')}>
                        <Text className='opacity-60'>Have an account? <Text className='text-blue-700 underline text-[14px] font-geo font-[300]'>Log in</Text></Text>
                    </Pressable>
                    <Text className={text}>
                        By continuing, you agree for YoYoMoods
                        <Pressable onPress={() => navigation.navigate('Home')} className={text + ' translate-y-1'}>
                            <Text className='text-blue-700  underline text-[12px]   font-geo font-[300]'> Terms & Conditions </Text>
                        </Pressable> and
                        <Pressable onPress={() => navigation.navigate('Home')} className={text + ' translate-y-1'}>
                            <Text className='text-blue-700  underline text-[12px] font-geo font-[300]'> Privacy Policy </Text>
                        </Pressable>: ps, we'll never share your personal data
                    </Text>
                </View>

            </ScrollView>
        </View>
    );
}

const text = 'text-[12px] font-geo font-[300]'