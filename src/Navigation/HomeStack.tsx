import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/home/HomeScreen';
import colors from '../constants/colors';

export type HomeStackParamList = {
  HomeScreen: undefined;
  ProfileScreen: undefined;
};
const HomeStack = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator
      initialRouteName="HomeScreen"
      screenOptions={{
        headerTintColor: colors.text.textPrimary,
      }}
    >
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{

          headerShown: false,
          headerTintColor: colors.text.textPrimary,
          headerStyle: { backgroundColor: colors.background.primaryGreen },
        }}
      />

    </Stack.Navigator>
  )
}

export default HomeStack

const styles = StyleSheet.create({})