import { Image, SafeAreaView, ScrollView, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Entypo from 'react-native-vector-icons/Entypo';
import useProfileStore from '../_store/useProfileStore';
import CalendarWidget from './components/CalendarWidget';
import { CurrentPhaseInfo } from '../_store/phase';
import CardShadow from '../_components/ui/CardShadow';
import ButtonGradient from '../_components/ui/ButtonGradient';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { goals } from '../_store/variables';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../_types/types';

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({navigation}: HomeScreenProps) {
  const { name, age, cycleIssues, physycalEmotionalProblems, goal } = useProfileStore()
  const phase = CurrentPhaseInfo()

  const labelImage = phase.phaseName === 'menstrual' ? require('../../assets/images/icons/pi1.png') : phase.phaseName === 'follicular' ? require('../../assets/images/icons/pi2.png') : phase.phaseName === 'ovulation' ? require('../../assets/images/icons/pi3.png') : require('../../assets/images/icons/pi4.png')

  return (
    <SafeAreaView className='bg-white min-h-screen'>
      <ScrollView className='py-6 px-4'>
        <View className='flex-row gap-1.5 my-4'>
          <Image source={labelImage} className="size-6" />
          <Text className='title'>Today’s Your day, {name}</Text>
        </View>
        <View className='gap-2.5 w-full'>
          <CalendarWidget />

          <View className='flex-row w-full gap-2.5  mb-6'>
            <CardShadow>
              <Text className='title'>{getOrdinalSuffix(phase.dayOfPhase)}</Text>
              <Text className='text-base font-geo'>day of my</Text>
              <Text className={`text-base font-geo ${textColors[phase.color]}`}>{phase.phaseName}</Text>
            </CardShadow>

            <CardShadow className='flex-1 flex-row justify-around items-center'>
                <View className='items-center gap-1'>
                    <Fontisto name="battery-quarter" size={32} color="#FF5B5B" />
                  <View className='flex-row items-center justify-center'>
                    <Text className='text-xs'>Energy</Text>
                    <MaterialCommunityIcons name="chevron-up" size={18} color="black" />
                  </View>
                </View>
                <View className='items-center gap-1'>
                  <MaterialCommunityIcons name="chart-line" size={32} color="#0020C399" />
                  <View className='flex-row items-center justify-center'>
                    <Text className='text-xs'>Libido</Text>
                    <MaterialCommunityIcons name="chevron-up" size={18} color="black" />
                  </View>
                </View>
                <View className='items-center gap-1'>
                    <Entypo name="emoji-neutral" size={32} color="#5DDA9D" />
                  <View className='flex-row items-center justify-center'>
                    <Text className='text-xs'>Mood</Text>
                    <MaterialCommunityIcons name="chevron-up" size={18} color="black" />
                  </View>
                </View>
            </CardShadow>
          </View>

          <View className='flex-row w-full gap-2.5 mb-2.5'>
            <CardShadow className='flex-row items-center gap-2 w-3/5 px-4'>
              <Image source={require('../../assets/images/icons/pils.png')} className="size-6" />
              <Text className='text-base font-geo w-3/4'>Don't forget to stock up on iron.</Text>
            </CardShadow>

            <CardShadow className='flex-row w-2/5 gap-2'>
            <Image source={require('../../assets/images/icons/pi1.png')} className="size-6" />

            <View className='flex-1'>
              <Text className='text-base font-geo'>Period in</Text>
              <Text className='title'>{phase.totalDays} days</Text>
            </View>
            </CardShadow>
          </View>

          <ButtonGradient
            title='Log Period & Symptoms'
            icon={<MaterialIcons name="trending-flat" size={28} />}
            className='mb-6 w-4/5 mx-auto'
            onPress={() => navigation.navigate('Calendar')}
          />

        </View>

        <CardShadow className='!p-0  !bg-gray-100 rounded-[32px] relative mb-6'>

          <View className='flex-row relative'>

            <View className='z-20  bg-white p-4 pr-10 rounded-tr-[40px]'>
              <Text className='font-archivo text-[20px]'>My protocol</Text>
            </View>
            <View className='items-center flex-row gap-2 -translate-x-1 bg-gray-100 z-10 justify-center px-4 rounded-bl-[40px]'>
              <Text className='text-xs pl-2'>Backed by science </Text>
              <View className='flex-row gap-2 items-center w-[42px] relative'>
                <Image source={require('../../assets/images/exp1.png')} className="size-6 absolute left-0" />
                <Image source={require('../../assets/images/exp2.png')} className="size-6 absolute left-4" />
                <Image source={require('../../assets/images/exp3.png')} className="size-6 absolute left-8" />
              </View>
            </View>
            <View className='-z-10 absolute h-10 top-1/2 w-20 bg-white left-[140px] rounded-tr-full' />
          </View>

          <View className='p-6 bg-white rounded-tr-[32px] rounded-b-[32px] overflow-hidden'>
            <View className='flex-row justify-between mb-4'>
              <View className='flex-row gap-2 w-1/2'>
                <Image source={require('../../assets/images/avatar.png')} className="size-[50px]" />
                <View >
                  <Text className='font-geo text-lg text-gray-600'>{name}, {age || 16}</Text>
                  <View className='flex-row items-center gap-1'>
                  <Image source={require('../../assets/images/goal.png')} className="size-6" />
                    <Text className='font-geo text-base text-gray-600'>goal</Text>
                  </View>
                </View>
              </View>
              <Text className='font-geo text-lg w-1/2'>{goals[goal-1]?.label || 'be real gangsta'}</Text>
            </View>
            <View className='gap-2.5'>
                <Text className='font-geo text-[#FF5B5B]'>Conditions & Symptoms</Text>
                <View className='flex-row gap-1 flex-wrap gap-y-2'>
                  {
                    [...cycleIssues, ...physycalEmotionalProblems].map(item => (
                      <Text key={item} className='border rounded-full p-2 px-3 border opacity-80'>{item}</Text>
                    ))
                  }
                </View>
            </View>
          </View>

        </CardShadow>

        {/* <View className='p-2 pt-4'>
                <Text className='mb-3 text-geo  pl-4 italic'>I'm {name} and my goal is {myGoals[goal-1]}</Text>

              </View>

              <View className='bg-green-100 p-4 ' >
                <Text className='font-geo text-2xl mb-2 font-semibold'>Personal info</Text>
                <Text className='font-geo text-lg mb-1 pl-2'>email: {email}</Text>
                <Text className='font-geo text-lg mb-1 pl-2'>bitrhDate: {birthDate}</Text>
                <Text className='font-geo text-lg mb-1 pl-2'>weight: {weight} kg</Text>
                <Text className='font-geo text-lg mb-1 pl-2'>height: {height} cm</Text>
              </View>

              <View className=' p-4' >
                <Text className='font-geo text-2xl mb-2 font-semibold'>Cycle info</Text>
                <Text className='font-geo text-lg mb-1 pl-2'>startMenstruation: {startMenstruation}</Text>
                <Text className='font-geo text-lg mb-1 pl-2'>menstruatioDuration: {menstruatioDuration}</Text>
                <Text className='font-geo text-lg mb-1 pl-2'>cycleDuration: {cycleDuration}</Text>
                <Text className='font-geo text-lg mb-1 pl-2'>periodColor: {periodColors[periodColor-1]}</Text>
              </View>

              <View className=' p-4 bg-yellow-100 ' >
                <Text className='font-geo text-2xl mb-2 font-semibold'>Healthy Errors</Text>
                <Text className='font-geo text-lg mb-1 pl-2'>cycle issues:</Text>
                <View className='flex-row gap-2  pl-2 flex-wrap mb-4'>
                  {cycleIssues.map(item => (
                    <Text key={item} className='border rounded-full p-1 px-3 border-red-500 text-red-500'>{item}</Text>
                  ))}
                </View>
                <Text className='font-geo text-lg mb-1 pl-2'>physycal & Emotional problems:</Text>
                <View className='flex-row gap-2  pl-2 flex-wrap mb-4'>
                  {physycalEmotionalProblems.map(item => (
                    <Text key={item} className='border rounded-full p-1 px-3 border-red-500 text-red-500'>{item}</Text>
                  ))}
                </View>
                <Text className='font-geo text-lg mb-1 pl-2'>flow: {flow}</Text>
                <Text className='font-geo text-lg mb-1 pl-2'>medicine: {isMedicine[medicine-1]}</Text>
              </View>
                <Text className='font-geo text-center text-green-300 uppercase text-xl   py-6 pb-20'>You are in the way to healthy life</Text> */}



      </ScrollView>
    </SafeAreaView>

  );
}

function getOrdinalSuffix(n: number): string {
  const suffixes = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;

  return `${n}${(suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0])}`;
}

const textColors: Record<string, string> = {
  red: 'text-red-400',
  pink: 'text-pink-400',
  yellow: 'text-yellow-400',
  green: 'text-green-400',
  gray: 'text-gray-200',
};