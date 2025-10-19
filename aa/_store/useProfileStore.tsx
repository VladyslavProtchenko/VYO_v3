import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Dayjs } from 'dayjs';


interface IInfoStore {
    name: string;
    email: string;
    birthDate: string | null;
    startMenstruation: string | null;
    menstruationDuration: number;
    cycleDuration: number;
    cycleIssues: string[];
    physycalEmotionalProblems: string[];
    periodColor: number;
    flow: string;
    medicine: number;
    weight: number;
    height: number;
    goal: number;
    finished: boolean;
    age: number;

    setValue: (data: number | string | string[] | null | boolean, key: string)=> void
    
}
const useProfileStore = create<IInfoStore>()(
    persist(
        (set) => ({
            name: 'Lily',
            email: '',
            age: 0,
            birthDate: null,
            startMenstruation: null,
            menstruationDuration: 5,
            cycleDuration: 28,
            cycleIssues: [],
            physycalEmotionalProblems: [],
            periodColor: 0,
            flow: '',
            medicine: 0,
            weight: 45,
            height: 170,
            goal: 0,
            finished: false,
            setValue: (data, key) =>   set((state) => ({...state, [key]: data })),
        }),
        //Values that will be saved in storage
        {
            name: 'profileInfo',
            storage: createJSONStorage(() => AsyncStorage),
            partialize: (state) => ({
                name: state.name,
                email: state.email,
                birthDate: state.birthDate,
                startMenstruation: state.startMenstruation,
                menstruationDuration: state.menstruationDuration,
                cycleDuration: state.cycleDuration,
                cycleIssues: state.cycleIssues,
                physycalEmotionalProblems: state.physycalEmotionalProblems,
                periodColor: state.periodColor,
                flow: state.flow,
                medicine: state.medicine,
                weight: state.weight,
                height: state.height,
                goal: state.goal,
                finished: state.finished,
                age: state.age,
              }),
        }
    )
);

export default useProfileStore;


