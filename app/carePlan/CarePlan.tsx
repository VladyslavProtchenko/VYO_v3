import { Image, ScrollView, Text, View, StyleSheet } from 'react-native';
import useProfileStore from '../_store/useProfileStore';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../_types/types';
import { typography } from '../../styles/globalStyles';
import Card from './components/Card';
import List from './components/List';
type Props = NativeStackScreenProps<RootStackParamList, 'HomeTabs'>;

export default function CarePlan() {
  const { name } = useProfileStore()

  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.headerContainer}>
        <View style={styles.headerInfo}>
          <Image source={require('../../assets/images/avatar.png')} style={styles.headerIcon} />
          <Text style={[typography.p]}>Today's Your day, {name}</Text>
        </View>
        <View style={styles.calendarIcon}>
          <MaterialIcons name="calendar-today" size={24} color="black" />
        </View>
      </View>
      <Card />
      <View style={styles.listContainer}>
        <List />
      </View>
      
    </ScrollView>

  );
}

const styles = StyleSheet.create({
  scrollView: {
    paddingTop: 50,
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  headerContainer: {
    flexDirection: 'row',
    paddingVertical: 16,
    justifyContent: 'space-between',
  },
  headerInfo:{
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  calendarIcon: {
    width: 44,
    height: 44,
    backgroundColor: 'white',
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIcon: {
    width: 44,
    height: 44,
  },
  listContainer: {
    marginVertical: 16,
  },


  editButton: {
    minHeight: 36,
    width: 80,
  },
});