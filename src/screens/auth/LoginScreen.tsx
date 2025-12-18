"use client"

import { StyleSheet, Text, View, TextInput, Pressable, Image } from "react-native"
import { useContext, useState } from "react"
import Snackbar from "react-native-snackbar"
import { AppwriteContext } from "../../contexts/AppwriteContext"
import type { NativeStackScreenProps } from "@react-navigation/native-stack"
import type { AuthStackParamList } from "../../Navigation/AuthStack"
import colors from "../../constants/colors"
import { useForm, Controller } from "react-hook-form"
import AppButton from "../../components/AppButton"
import Images from "../../constants/Images"

type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, "LoginScreen">

type LoginFormInputs = {
  email: string
  password: string
}

const LoginScreen = ({ navigation }: LoginScreenProps) => {
  const { appwrite, setIsLoggedIn, setCurrentUser } = useContext(AppwriteContext)
  const [error, setError] = useState<string>("")
  const [showPassword, setShowPassword] = useState(false)

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>()

  const onSubmit = (data: LoginFormInputs) => {
    console.log("Login Data:", data)

    const { email, password } = data

    if (email.length < 1 || password.length < 1) {
      setError("All fields are required")
      return
    }

    const user = { email, password }

    appwrite
      .login(user)
      .then((response) => {
        if (response) {
          setIsLoggedIn(true)
          appwrite.getCurrentUser().then((user) => {
            setCurrentUser(user)
          })
          Snackbar.show({
            text: "Login Success",
            duration: Snackbar.LENGTH_SHORT,
          })
        }
      })
      .catch((e) => {
        console.log(e)
        setError("Incorrect email or password")
      })
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>welcome</Text>

      <View style={styles.formContainer}>
        <Controller
          control={control}
          name="email"
          rules={{
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Invalid email address",
            },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <Text style={styles.inputLabel}>User name or Email</Text>
              <TextInput
                placeholder="Email"
                style={styles.input}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}
            </>
          )}
        />

        <Controller
          control={control}
          name="password"
          rules={{ required: "Password is required", minLength: { value: 6, message: "Min 6 characters" } }}
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <View style={styles.passwordContainer}>
                <Text style={styles.inputLabel}>Password</Text>
                <View style={styles.passwordInput}>
                  <TextInput
                    placeholder='Password'
                    style={styles.input}
                    secureTextEntry={!showPassword}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                  />
                  <Pressable onPress={() => setShowPassword((prev) => !prev)}>
                    <Image source={showPassword ? Images.eyeOff : Images.eye} style={styles.eyeIcon} />
                  </Pressable>
                </View>
              </View>
              {errors.password && <Text style={styles.error}>{errors.password.message}</Text>}
            </>
          )}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}
        <View style={styles.btnContainer}>
          <AppButton btnText='login' onPress={handleSubmit(onSubmit)} style={{ width: 200 }} btnTextStyles={{ color: colors.text.textPrimary }} />

          <Pressable onPress={() => navigation.navigate("ForgetPasswordScreen")} style={styles.signUpContainer}>
            <Text style={styles.noAccountLabel}>forgot Password</Text>
          </Pressable>
          <AppButton btnText='signUp' onPress={() => navigation.navigate("SignupScreen")} style={styles.signUp} btnTextStyles={{ color: colors.text.textPrimary }} />
          <Text>or sign up with</Text>

          <View style={styles.socials}>
            <Pressable onPress={() => { }} style={styles.signUpContainer}>
              <Image source={Images.facebook} style={styles.socialsIcon} />
            </Pressable>
            <Pressable onPress={() => { }} style={styles.signUpContainer}>
              <Image source={Images.google} style={styles.socialsIcon} />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background.primaryGreen,
    paddingTop: 90,
  },

  formContainer: {
    paddingTop: 50,
    paddingHorizontal: 20,
    height: "100%",
    backgroundColor: colors.background.primaryWhite,
    width: "100%",
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  },
  title: {
    color: colors.text.textPrimary,
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 40,
  },
  input: {
    width: "100%",
    padding: 12,
    borderRadius: 25,
    backgroundColor: "#D5F7E9",
    marginBottom: 10,
  },

  error: {
    color: "red",
    marginTop: 1,
    marginLeft: 10,
  },
  passwordContainer: {
    marginTop: 20,
  },
  passwordInput: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    position: "relative",
  },

  signUp: {
    backgroundColor: "#D5F7E9",
    alignItems: "center",
    justifyContent: "center",
    width: 200,
  },

  signUpContainer: {},
  noAccountLabel: {
    color: "#484848",
    alignSelf: "center",
    fontWeight: "bold",
    fontSize: 15,
    textDecorationLine: "underline",
  },
  signUpLabel: {
    color: "#1d9bf0",
  },

  inputLabel: {
    color: colors.text.textPrimary,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    marginLeft: 10,
  },

  eyeIcon: {
    position: "absolute",
    height: 10,
    width: 20,
    right: 20,
    top: 18,
  },
  btnContainer: {
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
    display: "flex",
    flexDirection: "column",
    gap: 15,
  },
  socials: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    width: "100%",
    marginTop: 5,
    gap: 15,
  },
  socialsIcon: {
    height: 35,
    width: 35,
    resizeMode: "contain",
  },
})

export default LoginScreen






// import {
//   StyleSheet,
//   Text,
//   View,
//   TextInput,
//   Pressable,
//   Image,
// } from 'react-native';
// import React, { useContext, useState } from 'react';
// import Snackbar from 'react-native-snackbar';
// import { AppwriteContext } from '../../contexts/AppwriteContext';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { AuthStackParamList } from '../../Navigation/AuthStack';
// import colors from '../../constants/colors';
// import { useForm, Controller, Form } from 'react-hook-form';
// import AppButton from '../../components/AppButton';
// import Images from '../../constants/Images';

// type LoginScreenProps = NativeStackScreenProps<
//   AuthStackParamList,
//   'LoginScreen'
// >;




// type LoginFormInputs = {
//   email: string;
//   password: string;
// };

// const LoginScreen = ({ navigation }: LoginScreenProps) => {

//   const { appwrite, setIsLoggedIn } = useContext(AppwriteContext);
//   const [error, setError] = useState<string>('');
//   const [showPassword, setShowPassword] = useState(false);






//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<LoginFormInputs>();

//   const onSubmit = (data: LoginFormInputs) => {
//     console.log('Login Data:', data);

//     const { email, password } = data;

//     if (email.length < 1 || password.length < 1) {
//       setError('All fields are required');
//       return;
//     }

//     const user = { email, password };

//     appwrite
//       .login(user)
//       .then(response => {
//         if (response) {
//           setIsLoggedIn(true);
//           Snackbar.show({
//             text: 'Login Success',
//             duration: Snackbar.LENGTH_SHORT,
//           });
//         }
//       })
//       .catch(e => {
//         console.log(e);
//         setError('Incorrect email or password');
//       });
//   };





//   return (
//     <View style={styles.container} >
//       <Text style={styles.title}>
//         Welcome
//       </Text>

//       <View style={styles.formContainer}>
//         <Controller
//           control={control}
//           name="email"
//           rules={{
//             required: 'Email is required',
//             pattern: {
//               value: /^\S+@\S+$/i,
//               message: 'Invalid email address',
//             },
//           }}
//           render={({ field: { onChange, onBlur, value } }) => (
//             <>
//               <Text style={styles.inputLabel}>Username Or Email</Text>
//               <TextInput
//                 placeholder="Email"
//                 style={styles.input}
//                 onBlur={onBlur}
//                 onChangeText={onChange}
//                 value={value}
//                 keyboardType="email-address"
//                 autoCapitalize="none"
//               />
//               {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}
//             </>
//           )}
//         />


//         <Controller
//           control={control}
//           name="password"
//           rules={{ required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } }}
//           render={({ field: { onChange, onBlur, value } }) => (
//             <>


//               <View style={styles.passwordContainer}>
//                 <Text style={styles.inputLabel}>Password</Text>
//                 <View style={styles.passwordInput}>

//                   <TextInput
//                     placeholder="Password"
//                     style={styles.input}
//                     secureTextEntry={!showPassword}
//                     onBlur={onBlur}
//                     onChangeText={onChange}
//                     value={value}
//                   />
//                   <Pressable onPress={() => setShowPassword((prev) => !prev)}>
//                     <Image
//                       source={showPassword ? Images.eyeOff : Images.eye}
//                       style={styles.eyeIcon}
//                     />
//                   </Pressable>
//                 </View>
//               </View>
//               {errors.password && <Text style={styles.error}>{errors.password.message}</Text>}
//             </>
//           )}
//         />

//         {error ? <Text style={styles.error}>{error}</Text> : null}
//         <View style={styles.btnContainer}>
//           <AppButton btnText='Login' onPress={handleSubmit(onSubmit)} />

//           <Pressable
//             onPress={() => navigation.navigate('ForgetPasswordScreen')}
//             style={styles.signUpContainer}>
//             <Text style={styles.noAccountLabel}>
//               Forgot Password?
//             </Text>
//           </Pressable>
//           <AppButton btnText='Sign Up' onPress={() => navigation.navigate('SignupScreen')} style={styles.signUp} />
//           <Text>or sign up with</Text>

//           <View style={styles.socials}>
//             <Pressable
//               onPress={() => { }}
//               style={styles.signUpContainer}>
//               <Image
//                 source={Images.facebook}
//                 style={styles.socialsIcon}
//               />

//             </Pressable>
//             <Pressable
//               onPress={() => { }}
//               style={styles.signUpContainer}>
//               <Image
//                 source={Images.google}
//                 style={styles.socialsIcon}
//               />
//             </Pressable>
//           </View>

//         </View>
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: colors.background.primaryGreen,
//     paddingTop: 90
//   },

//   formContainer: {
//     paddingTop: 50,
//     paddingHorizontal: 20,
//     height: '100%',
//     backgroundColor: colors.background.primaryWhite,
//     width: '100%',
//     borderTopLeftRadius: 50,
//     borderTopRightRadius: 50,
//   },
//   title: {
//     color: colors.text.textPrimary,
//     fontSize: 32,
//     fontWeight: 'bold',
//     marginBottom: 40,
//   },
//   input: {
//     width: '100%',
//     padding: 12,
//     borderRadius: 25,
//     backgroundColor: '#D5F7E9',
//     marginBottom: 10,
//   },

//   error: {
//     color: 'red',
//     marginTop: 1,
//     marginLeft: 10
//   },
//   passwordContainer: {
//     marginTop: 20,

//   },
//   passwordInput: {
//     display: 'flex',
//     flexDirection: 'row',
//     width: '100%',
//     position: 'relative',
//   },

//   signUp: {
//     backgroundColor: '#D5F7E9',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   signUpContainer: {
//   },
//   noAccountLabel: {
//     color: '#484848',
//     alignSelf: 'center',
//     fontWeight: 'bold',
//     fontSize: 15,
//     textDecorationLine: 'underline',
//   },
//   signUpLabel: {
//     color: '#1d9bf0',
//   },

//   inputLabel: {
//     color: colors.text.textPrimary,
//     fontSize: 16,
//     fontWeight: 'bold',
//     marginBottom: 10,
//     marginLeft: 10
//   },

//   eyeIcon: {
//     position: 'absolute',
//     height: 10,
//     width: 20,
//     right: 20,
//     top: 18,
//   },
//   btnContainer: {

//     marginTop: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//     display: 'flex',
//     flexDirection: 'column',
//     gap: 15,
//   },
//   socials: {
//     display: 'flex',
//     flexDirection: 'row',
//     justifyContent: 'center',
//     width: '100%',
//     marginTop: 5,
//     gap: 15,
//   },
//   socialsIcon: {
//     height: 35,
//     width: 35,
//     resizeMode: 'contain',
//   }
// });


// export default LoginScreen;
