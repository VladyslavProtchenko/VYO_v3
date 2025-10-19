import { View, Text, ImageBackground, ScrollView } from 'react-native'
import React, { useState } from 'react'
import ButtonRounded from '../_components/ui/ButtonRounded';
import Input from '../_components/ui/Input';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../_types/types';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
type Props = NativeStackScreenProps<RootStackParamList, 'EmailResetPassword'>;


export default function EmailResetPassword({ navigation }: Props) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState<{ type: string; message: string } | null>(null);
    const [step, setStep] = useState(1);
    const EmailForm = () => {
        return (
            <>
                <Input
                    type='email_address'
                    style='mb-6'
                    placeholder='Email'
                    value={email}
                    onChange={setEmail}
                />
                <ButtonRounded
                    title='Send'
                    icon={(<MaterialIcons name="trending-flat" size={28} color="white" />)}
                    type='black'
                    onPress={() => setStep(2)}
                    iconLeft={false}
                />
            </>
        )
    }
    const PasswordForm = () => {
        return (
            <>
                <View className=' mb-6'>
                    <Input
                        type='password'
                        placeholder='New Password'
                        value={password}
                        onChange={setPassword}
                    />
                    <Text className={`text-[12px] mt-2 opacity-60 font-geo font-[300] ${!password ? 'text-red-500' : ''}`}>Minimum 8 characters</Text>

                    <Input
                        style='mt-6'
                        type='password'
                        placeholder='Confirm Password'
                        value={confirmPassword}
                        onChange={setConfirmPassword}
                    />

                </View>
                <ButtonRounded
                    title='Change Password'
                    icon={(<MaterialIcons name="trending-flat" size={28} color="white" />)}
                    type='black'
                    onPress={() => navigation.navigate('Intro')}
                    iconLeft={false}
                />
            </>
        )
    }
    return (
        <View className='flex-1 bg-white w-full'>
            <ImageBackground source={require('../../assets/images/resetPass.png')} resizeMode="cover" className='h-1/4 w-full items-center pt-20' />
            <ScrollView className='p-6'>
                <Text className='font-archivo text-[36px] leading-[36px] w-full mb-6'>Reset password</Text>
                {step === 1 && <EmailForm />}
                {step === 2 && <PasswordForm />}
            </ScrollView>
        </View>
    )
}