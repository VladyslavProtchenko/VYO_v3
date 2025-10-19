import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../_types/types.ts';
import Step1 from './steps/Step_1.tsx';
import Step2 from './steps/Step_2.tsx';
import Step3 from './steps/Step_3.tsx';
import Step4 from './steps/Step_4.tsx';
import Step5 from './steps/Step_5.tsx';
import Step6 from './steps/Step_6.tsx';
import Step7 from './steps/Step_7.tsx';
import Step8 from './steps/Step_8.tsx';
import Step9 from './steps/Step_9.tsx';
type Props = NativeStackScreenProps<RootStackParamList, 'CompleteProfile'>;


export default function CompleteProfile({ navigation }: Props) {
  const [step, setStep] = useState(1);


  return (
    <>
      {step === 1 && <Step1 setStep={setStep} navigation={navigation} />}
      {step === 2 && <Step2 setStep={setStep} />}
      {step === 3 && <Step3 setStep={setStep} />}
      {step === 4 && <Step4 setStep={setStep} />}
      {step === 5 && <Step5 setStep={setStep} />}
      {step === 6 && <Step6 setStep={setStep} />}
      {step === 7 && <Step7 setStep={setStep} />}
      {step === 8 && <Step8 setStep={setStep} />}
      {step === 9 && <Step9 setStep={setStep} navigation={navigation} />}
    </>
  );
}