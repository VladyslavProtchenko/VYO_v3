import { View, Text, ImageBackground, ScrollView, Alert, KeyboardAvoidingView, Platform, Dimensions, Animated, Keyboard, StyleSheet, Pressable } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../_types/types';
import ButtonRounded from '../_components/ui/ButtonRounded';
import Input from '../_components/ui/Input';
import { useCreate } from '../_hooks/useTestRequest';
import { registrationSchema, RegistrationFormData } from '../_types/validation';
import { typography, globalStyles } from '../../styles/globalStyles';

type Props = NativeStackScreenProps<RootStackParamList, 'EmailRegistration'>;

export default function SignUp({ navigation }: Props) {
    const { isPending, mutate: sendRequest } = useCreate();
    const overlayOpacity = useRef(new Animated.Value(0)).current; 
    const [keyboardOffset, setKeyboardOffset] = useState(10);
    
    const { control, handleSubmit, formState: { errors, isValid } } = useForm<RegistrationFormData>({
        resolver: zodResolver(registrationSchema),
        mode: 'onChange',
        defaultValues: { 
            name: '', 
            email: '', 
            password: '' 
        }
    });

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => Animated.timing(overlayOpacity, { toValue: 1,  duration: 100, useNativeDriver: true,  }).start());
        const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => Animated.timing(overlayOpacity, { toValue: 0, duration: 100, useNativeDriver: true, }).start());

        return () => {
            keyboardDidShowListener?.remove();
            keyboardDidHideListener?.remove();
        };
    }, [overlayOpacity]);

    const onSubmit = (data: RegistrationFormData) => {
        sendRequest(undefined, {
            onSuccess: () => {
                navigation.navigate('Privacy');
            },
            onError: (error) => {
                Alert.alert('Error', JSON.stringify(error.message));
            }
        });
    };


    return (
        <KeyboardAvoidingView 
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={keyboardOffset}
        >
            <View style={styles.imageContainer}>
                <ImageBackground 
                    source={require('../../assets/images/sign-up.png')} 
                    resizeMode="cover" 
                    style={styles.backgroundImage}
                />
                {/* <Animated.View 
                    style={[
                        styles.overlay,
                        { opacity: overlayOpacity }
                    ]}
                /> */}
            </View>
            <ScrollView style={styles.content}>
                <Text style={[typography.h1, styles.title]}>You deserve the best</Text>

                <View style={styles.inputsContainer}>
                    <Controller
                        control={control}
                        name="name"
                        render={({ field: { onChange, onBlur, value } }) => (
                            <Input
                                type='email-address'
                                placeholder='Name'
                                value={value}
                                onChange={onChange}
                                onBlur={onBlur}
                                error={errors.name ? { type: 'name', message: errors.name.message || 'Name is required' } : null}
                            />
                        )}
                    />
                    
                    <Controller
                        control={control}
                        name="email"
                        render={({ field: { onChange, onBlur, value } }) => (
                            <Input
                                type='email-address'
                                placeholder='Email'
                                value={value}
                                onChange={onChange}
                                onBlur={onBlur}
                                error={errors.email ? { type: 'email', message: errors.email.message || 'Email is required' } : null}
                            />
                        )}
                    />
                   
                    <Controller
                        control={control}
                        name="password"
                        render={({ field: { onChange, onBlur, value } }) => (
                            <Input
                                type='password'
                                placeholder='Password'
                                value={value}
                                onChange={onChange}
                                onBlur={onBlur}
                                error={errors.password ? { type: 'password', message: errors.password.message || 'Password is required' } : null}
                            />
                        )}
                    />
                </View>
                
                <Text style={[typography.p, styles.helperText, errors.password && styles.helperTextWithError]}>
                    Minimum 8 characters
                </Text>
                
                <View style={styles.bottomContainer}>
                    <Text style={[typography.p, styles.termsText]}>
                        By continuing, you agree for YoYoMoods{' '}
                        <Pressable onPress={() => Alert.alert('Info', 'Terms & Conditions coming soon!')}>
                            <Text style={[globalStyles.textLink, styles.termsLink]}>Terms & Conditions</Text>
                        </Pressable>
                        {' '}and{' '}
                        <Pressable onPress={() => Alert.alert('Info', 'Privacy Policy coming soon!')}>
                            <Text style={[globalStyles.textLink, styles.termsLink]}>Privacy Policy</Text>
                        </Pressable>
                        : ps, we'll never share your personal data
                    </Text>
                    
                    <ButtonRounded
                        title='Create Account'
                        icon={(<MaterialIcons name="trending-flat" size={28} color="white" />)}
                        type='black'
                        onPress={handleSubmit(onSubmit)}
                        iconLeft={false}
                        enabled={!isPending && isValid}
                    />
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        width: '100%',
    },
    imageContainer: {
        flex: 0.4,
        width: '100%',
        position: 'relative',
    },
    backgroundImage: {
        width: '100%',
        flex: 1,
        alignItems: 'center',
        paddingTop: 80, // pt-20
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 200,
        backgroundColor: 'white',
    },
    content: {
        flex: 1,
        paddingTop: 40, // pt-10
        paddingHorizontal: 16, // px-4
    },
    title: {
        marginBottom: 24, // mb-6
    },
    inputsContainer: {
        gap: 24, // gap-6
        marginBottom: 8, // mb-2
    },
    helperText: {
        opacity: 0.6,
    },
    helperTextWithError: {
        marginTop: 24, // mt-6
    },
    bottomContainer: {
        marginTop: 24, // mt-6
    },
    termsText: {
        fontSize: 14, // !text-[14px]
        marginBottom: 24, // mb-6
    },
    termsLink: {
        transform: [{ translateY: 4 }],
        textDecorationLine: 'underline',
    },
});