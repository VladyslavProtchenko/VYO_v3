import { View, Text, ImageBackground, ScrollView, TextInput, Button, SafeAreaView } from 'react-native'
import React, { useState } from 'react'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../_types/types';
import ButtonRounded from '../_components/ui/ButtonRounded';
import Input from '../_components/ui/Input';

type Props = NativeStackScreenProps<RootStackParamList, 'EmailRegistration'>;

export default function SignUp({ navigation }: Props) {
    const [name, setName] = useState('')
    const [emailAddress, setEmailAddress] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<{ type: string; message: string } | null>(null);


    return (
        <View className='flex-1 bg-white w-full'>
            <ImageBackground source={require('../../assets/images/signup.png')} resizeMode="cover" className='h-1/4 w-full items-center pt-20'></ImageBackground>
            <ScrollView className='p-6'>
                <Text className='font-archivo text-[36px] leading-[36px] w-full mb-6'>You’re worth it</Text>

                <View className='gap-6 mb-2'>
                    <Input
                        type='text'
                        placeholder='Name'
                        value={name}
                        onChange={setName}
                        error={error}
                    />
                    <View className='relative'>
                        <Input
                            type='email_address'
                            placeholder='Email'
                            value={emailAddress}
                            onChange={setEmailAddress}
                            error={error}
                        />

                    </View>

                    <Input
                        placeholder='Password'
                        value={password}
                        error={error}
                        onChange={setPassword}
                        type='password'
                    />
                </View>
                {(error && error.type === 'password') ? <View className='h-[16px]' /> : <Text className={`text-[12px]  opacity-60 font-geo font-[300] `}>Minimum 8 characters</Text>}
                <View className='gap-4 mt-[50px]'>
                    <Text className='text-[12px] font-geo font-[300] text-center mb-6'>
                        By continuing, you agree for YoYoMoods <Text className='text-blue-700 underline'>Terms & Conditions</Text> and <Text className='text-blue-700 underline'>Privacy Policy</Text>: ps, we'll never share your personal data
                    </Text>
                    <ButtonRounded
                        title='Create Account'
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