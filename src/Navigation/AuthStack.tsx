import React from 'react'
import { StyleSheet, View } from 'react-native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LoginScreen from '../screens/auth/LoginScreen';
import SignupScreen from '../screens/auth/SignupScreen';
import ForgetPasswordScreen from '../screens/auth/ForgetPasswordScreen';

export type AuthStackParamList={
  LoginScreen: undefined,
  SignupScreen: undefined,
  ForgetPasswordScreen: undefined,

}
const Stack = createNativeStackNavigator<AuthStackParamList>()
export default function AuthStack ()  {
  return (

  <Stack.Navigator initialRouteName='LoginScreen'  screenOptions={{ headerShown: false }} >
    <Stack.Screen name='LoginScreen' component={LoginScreen} />
    <Stack.Screen name='SignupScreen' component={SignupScreen}/>
    <Stack.Screen name='ForgetPasswordScreen' component={ForgetPasswordScreen}/>


  </Stack.Navigator>

  )
}
 

const styles = StyleSheet.create({})