import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Dayjs } from 'dayjs';


interface IInfoStore {
    name: string;
    email: string;
    age: number;

    birthDate: string | null;
    startMenstruation: string | null;
    menstruationDuration: number;
    cycleDuration: number;

    diagnoses: string[];

    symptoms: string[];

    flow: string;
    isRegularPeriod: string;

    isPain: boolean | null;
    painType: string;
    intensity: number;

    painPeriod: string;
    painLocation: string;
    painDuration: string;

    painCase: string;
    isMedicine: string;

    isPainChange: string;

    surgery: string;
    surgeryDate: string;
    otherSymptoms: string[];


    isDiagnosed: boolean;
    finished: boolean;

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

            diagnoses: [],

            symptoms: [],

            flow: '',
            isRegularPeriod: '',

            isPain: null,
            painType: '',
            intensity: 0,

            painPeriod: '',
            painLocation: '',
            painDuration: '',

            painCase: '',
            isMedicine: '',

            isPainChange: '',

            surgery: '',
            surgeryDate: '',
            otherSymptoms: [],

            isDiagnosed: false,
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
                flow: state.flow,
                isRegularPeriod: state.isRegularPeriod,
                isPain: state.isPain,
                painType: state.painType,
                intensity: state.intensity,
                painPeriod: state.painPeriod,
                painLocation: state.painLocation,
                painDuration: state.painDuration,
                painCase: state.painCase,
                isMedicine: state.isMedicine,
                isPainChange: state.isPainChange,
                surgery: state.surgery,
                surgeryDate: state.surgeryDate,
                finished: state.finished,
                age: state.age,
              }),
        }
    )
);

export default useProfileStore;


