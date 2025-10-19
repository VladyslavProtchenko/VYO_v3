import { Image, SafeAreaView, ScrollView, Text, View, StyleSheet } from 'react-native';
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
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { TabParamList } from '../_types/types';
import { typography } from '../../styles/globalStyles';

type HomeScreenProps = BottomTabScreenProps<TabParamList, 'Home'>;

export default function HomeScreen({navigation}: HomeScreenProps) {
  const { name, age, diagnoses, symptoms } = useProfileStore()
  const phase = CurrentPhaseInfo()

  const labelImage = phase.phaseName === 'menstrual' ? require('../../assets/images/icons/pi1.png') : phase.phaseName === 'follicular' ? require('../../assets/images/icons/pi2.png') : phase.phaseName === 'ovulation' ? require('../../assets/images/icons/pi3.png') : require('../../assets/images/icons/pi4.png')

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.headerContainer}>
          <Image source={labelImage} style={styles.headerImage} />
          <Text style={typography.h1}>Today's Your day, {name}</Text>
        </View>
        <View style={styles.contentContainer}>
          <CalendarWidget />

          <View style={styles.statsRow}>
            <CardShadow>
              <Text style={typography.h1}>{getOrdinalSuffix(phase.dayOfPhase)}</Text>
              <Text style={[typography.p, styles.baseText]}>day of my</Text>
              <Text style={[typography.p, styles.baseText, { color: textColors[phase.color] }]}>{phase.phaseName}</Text>
            </CardShadow>

            <CardShadow style={styles.metricsCard}>
                <View style={styles.metricItem}>
                    <Fontisto name="battery-quarter" size={32} color="#FF5B5B" />
                  <View style={styles.metricLabelContainer}>
                    <Text style={styles.metricLabel}>Energy</Text>
                    <MaterialCommunityIcons name="chevron-up" size={18} color="black" />
                  </View>
                </View>
                <View style={styles.metricItem}>
                  <MaterialCommunityIcons name="chart-line" size={32} color="#0020C399" />
                  <View style={styles.metricLabelContainer}>
                    <Text style={styles.metricLabel}>Libido</Text>
                    <MaterialCommunityIcons name="chevron-up" size={18} color="black" />
                  </View>
                </View>
                <View style={styles.metricItem}>
                    <Entypo name="emoji-neutral" size={32} color="#5DDA9D" />
                  <View style={styles.metricLabelContainer}>
                    <Text style={styles.metricLabel}>Mood</Text>
                    <MaterialCommunityIcons name="chevron-up" size={18} color="black" />
                  </View>
                </View>
            </CardShadow>
          </View>

          <View style={styles.reminderRow}>
            <CardShadow style={styles.reminderCard}>
              <Image source={require('../../assets/images/icons/pils.png')} style={styles.reminderIcon} />
              <Text style={[typography.p, styles.reminderText]}>Don't forget to stock up on iron.</Text>
            </CardShadow>

            <CardShadow style={styles.periodCard}>
            <Image source={require('../../assets/images/icons/pi1.png')} style={styles.reminderIcon} />

            <View style={styles.periodInfo}>
              <Text style={[typography.p, styles.baseText]}>Period in</Text>
              <Text style={typography.h1}>{phase.totalDays} days</Text>
            </View>
            </CardShadow>
          </View>

          <ButtonGradient
            title='Log Period & Symptoms'
            icon={<MaterialIcons name="trending-flat" size={28} />}
            className={styles.logButton}
            onPress={() => {}}
          />

        </View>

        <CardShadow style={styles.protocolCard}>

          <View style={styles.protocolHeader}>

            <View style={styles.protocolTitleContainer}>
              <Text style={[typography.h1, styles.protocolTitle]}>My protocol</Text>
            </View>
            <View style={styles.backedByScienceContainer}>
              <Text style={styles.backedText}>Backed by science </Text>
              <View style={styles.expertsContainer}>
                <Image source={require('../../assets/images/exp1.png')} style={[styles.expertImage, styles.expert1]} />
                <Image source={require('../../assets/images/exp2.png')} style={[styles.expertImage, styles.expert2]} />
                <Image source={require('../../assets/images/exp3.png')} style={[styles.expertImage, styles.expert3]} />
              </View>
            </View>
            <View style={styles.curveBackground} />
          </View>

          <View style={styles.protocolContent}>
            <View style={styles.profileRow}>
              <View style={styles.profileInfo}>
                <Image source={require('../../assets/images/avatar.png')} style={styles.avatarImage} />
                <View>
                  <Text style={[typography.p, styles.profileName]}>{name}, {age || 16}</Text>
                  <View style={styles.goalRow}>
                  <Image source={require('../../assets/images/goal.png')} style={styles.goalIcon} />
                    <Text style={[typography.p, styles.goalText]}>goal</Text>
                  </View>
                </View>
              </View>
              <Text style={[typography.p, styles.goalLabel]}>{'be real gangsta'}</Text>
            </View>
            <View style={styles.conditionsSection}>
                <Text style={[typography.p, styles.conditionsTitle]}>Conditions & Symptoms</Text>
                <View style={styles.tagsContainer}>
                  {
                    [...diagnoses, ...symptoms].map(item => (
                      <Text key={item} style={styles.tag}>{item}</Text>
                    ))
                  }
                </View>
            </View>
          </View>

        </CardShadow>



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
  red: '#F87171',
  pink: '#F472B6',
  yellow: '#FBBF24',
  green: '#34D399',
  gray: '#D1D5DB',
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: 'white',
    flex: 1,
  },
  scrollView: {
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  headerContainer: {
    flexDirection: 'row',
    gap: 6,
    marginVertical: 16,
  },
  headerImage: {
    width: 24,
    height: 24,
  },
  contentContainer: {
    gap: 10,
    width: '100%',
  },
  statsRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
    marginBottom: 24,
  },
  metricsCard: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  metricItem: {
    alignItems: 'center',
    gap: 4,
  },
  metricLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricLabel: {
    fontSize: 12,
  },
  reminderRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
    marginBottom: 10,
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    width: '60%',
    paddingHorizontal: 16,
  },
  reminderIcon: {
    width: 24,
    height: 24,
  },
  reminderText: {
    width: '75%',
  },
  periodCard: {
    flexDirection: 'row',
    width: '40%',
    gap: 8,
  },
  periodInfo: {
    flex: 1,
  },
  baseText: {
    fontSize: 16,
  },
  logButton: {
    marginBottom: 24,
    width: '80%',
    alignSelf: 'center',
  },
  protocolCard: {
    padding: 0,
    backgroundColor: '#F3F4F6',
    borderRadius: 32,
    marginBottom: 24,
  },
  protocolHeader: {
    flexDirection: 'row',
    position: 'relative',
  },
  protocolTitleContainer: {
    zIndex: 20,
    backgroundColor: '#FFFFFF',
    padding: 16,
    paddingRight: 40,
    borderTopRightRadius: 40,
  },
  protocolTitle: {
    fontSize: 20,
  },
  backedByScienceContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    transform: [{ translateX: -4 }],
    backgroundColor: '#F3F4F6',
    zIndex: 10,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderBottomLeftRadius: 40,
  },
  backedText: {
    fontSize: 12,
    paddingLeft: 8,
  },
  expertsContainer: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    width: 42,
    position: 'relative',
  },
  expertImage: {
    width: 24,
    height: 24,
    position: 'absolute',
  },
  expert1: {
    left: 0,
  },
  expert2: {
    left: 16,
  },
  expert3: {
    left: 32,
  },
  curveBackground: {
    zIndex: -10,
    position: 'absolute',
    height: 40,
    top: '50%',
    width: 80,
    backgroundColor: 'white',
    left: 140,
    borderTopRightRadius: 100,
  },
  protocolContent: {
    padding: 24,
    backgroundColor: 'white',
    borderTopRightRadius: 32,
    borderBottomRightRadius: 32,
    borderBottomLeftRadius: 32,
    overflow: 'hidden',
  },
  profileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  profileInfo: {
    flexDirection: 'row',
    gap: 8,
    width: '50%',
  },
  avatarImage: {
    width: 50,
    height: 50,
  },
  profileName: {
    fontSize: 18,
    color: '#4B5563',
  },
  goalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  goalIcon: {
    width: 24,
    height: 24,
  },
  goalText: {
    fontSize: 16,
    color: '#4B5563',
  },
  goalLabel: {
    fontSize: 18,
    width: '50%',
  },
  conditionsSection: {
    gap: 10,
  },
  conditionsTitle: {
    color: '#FF5B5B',
  },
  tagsContainer: {
    flexDirection: 'row',
    gap: 4,
    flexWrap: 'wrap',
    rowGap: 8,
  },
  tag: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 8,
    paddingHorizontal: 12,
    borderColor: '#000',
    opacity: 0.8,
  },
});
