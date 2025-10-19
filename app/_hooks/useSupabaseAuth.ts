// import { useState, useEffect } from 'react';
// import { Session, User } from '@supabase/supabase-js';
// import { supabase } from '../_config/supabase';

// // Хук для отслеживания состояния аутентификации
// export const useAuth = () => {
//   const [user, setUser] = useState<User | null>(null);
//   const [session, setSession] = useState<Session | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Получаем текущую сессию
//     const getSession = async () => {
//       const { data: { session } } = await supabase.auth.getSession();
//       setSession(session);
//       setUser(session?.user ?? null);
//       setLoading(false);
//     };

//     getSession();

//     // Слушаем изменения аутентификации
//     const { data: { subscription } } = supabase.auth.onAuthStateChange(
//       async (event, session) => {
//         setSession(session);
//         setUser(session?.user ?? null);
//         setLoading(false);
//       }
//     );

//     return () => subscription.unsubscribe();
//   }, []);

//   return { user, session, loading };
// };

// // Хук для входа по email и паролю
// export const useSignIn = () => {
//   const [loading, setLoading] = useState(false);

//   const signIn = async (email: string, password: string) => {
//     try {
//       setLoading(true);
//       const { data, error } = await supabase.auth.signInWithPassword({
//         email,
//         password,
//       });

//       if (error) {
//         return { success: false, error: error.message };
//       }

//       return { success: true, data };
//     } catch (err) {
//       return { success: false, error: 'Unexpected error occurred' };
//     } finally {
//       setLoading(false);
//     }
//   };

//   return { signIn, loading };
// };

// // Хук для регистрации
// export const useSignUp = () => {
//   const [loading, setLoading] = useState(false);

//   const signUp = async (email: string, password: string) => {
//     try {
//       setLoading(true);
//       const { data, error } = await supabase.auth.signUp({
//         email,
//         password,
//       });

//       if (error) {
//         return { success: false, error: error.message };
//       }

//       return { success: true, data };
//     } catch (err) {
//       return { success: false, error: 'Unexpected error occurred' };
//     } finally {
//       setLoading(false);
//     }
//   };

//   return { signUp, loading };
// };

// // Хук для сброса пароля
// export const useResetPassword = () => {
//   const [loading, setLoading] = useState(false);

//   const resetPassword = async (email: string) => {
//     try {
//       setLoading(true);
//       const { error } = await supabase.auth.resetPasswordForEmail(email);

//       if (error) {
//         return { success: false, error: error.message };
//       }

//       return { success: true };
//     } catch (err) {
//       return { success: false, error: 'Unexpected error occurred' };
//     } finally {
//       setLoading(false);
//     }
//   };

//   return { resetPassword, loading };
// };

// // Хук для выхода
// export const useSignOut = () => {
//   const [loading, setLoading] = useState(false);

//   const signOut = async () => {
//     try {
//       setLoading(true);
//       const { error } = await supabase.auth.signOut();
      
//       if (error) {
//         return { success: false, error: error.message };
//       }
      
//       return { success: true };
//     } catch (err) {
//       return { success: false, error: 'Unexpected error occurred' };
//     } finally {
//       setLoading(false);
//     }
//   };

//   return { signOut, loading };
// };
