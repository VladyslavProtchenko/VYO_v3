import { TextInput, Text, TouchableOpacity, View, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons';


interface IProps {
  type: 'text' | 'email_address' | 'password';
  value: string;
  onChange: (value: string) => void;
  onBlur?: (data: any) => void;
  isPassword?: boolean;
  style?: any;
  placeholder?: string;
  isPasswordConfirm?: boolean;
  error?: { type: string, message: string | undefined } | null;
}
export default function Input({
  type,
  value,
  onChange,
  onBlur,
  style,
  placeholder = 'Type here',
  isPasswordConfirm = true,
  error,
}: IProps) {
  const [show, setShow] = useState(type !== 'password');
  const getInputStyle = () => {
    const baseStyle = styles.input;
    const errorStyle = (!isPasswordConfirm || (error && error.type === type)) ? styles.inputError : {};
    return [baseStyle, errorStyle, style];
  };

  return (
    <View style={styles.container}>
      {value.length !== 0 && <Text style={styles.placeholderLabel}>{placeholder}</Text>}
      <TextInput
        autoCapitalize={type === 'text' ? 'words' : 'none'}
        autoCorrect={false}
        keyboardType={type === 'email_address' ? 'email-address' : 'default'}
        style={getInputStyle()}
        placeholder={placeholder}
        value={value}
        onChangeText={onChange}
        secureTextEntry={!show}
        onBlur={onBlur}
        returnKeyType={type === 'password' ? 'done' : 'next'}
        enablesReturnKeyAutomatically={true}
      />
      {error && <Text style={styles.errorText}>{error.message}</Text>}

      {type === 'password' && (
        <TouchableOpacity onPress={() => setShow(!show)} style={styles.eyeIcon}>
          <Ionicons
            name={show ? 'eye-off-outline' : 'eye-outline'}
            size={24}
            color={isPasswordConfirm ? 'gray' : 'red'}
          />
        </TouchableOpacity>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: '100%',
    flexDirection: 'row',
  },
  placeholderLabel: {
    position: 'absolute',
    left: 8,
    top: 0,
    opacity: 0.6,
    fontFamily: 'Geologica',
    fontSize: 16,
  },
  input: {
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: '#9CA3AF', // border-gray-400 equivalent
    paddingHorizontal: 12, // px-3 equivalent
    paddingTop: 28, // pt-7 equivalent
    paddingBottom: 4, // pb-1 equivalent
    fontFamily: 'Geologica',
    fontSize: 16,
  },
  inputError: {
    borderBottomColor: '#EF4444', // border-red-500 equivalent
    color: '#EF4444', // text-red-500 equivalent
  },
  errorText: {
    fontSize: 14,
    position: 'absolute',
    bottom: -24, // -bottom-6 equivalent
    fontFamily: 'Geologica',
    fontWeight: '300',
    color: '#EF4444', // text-red-500 equivalent
  },
  eyeIcon: {
    position: 'absolute',
    bottom: '50%',
    right: 16, // right-4 equivalent
    transform: [{ translateY: 12 }], // translate-y-1/2 equivalent
  },
});