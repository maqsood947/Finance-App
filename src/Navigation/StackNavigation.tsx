import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeStack from './HomeStack';
import AccountsScreen from '../screens/accounts/Transactions';
import AddItemsModal from '../screens/modals/AddItemsModal';
import colors from '../constants/colors';
import HeaderRightAvatar from '../components/HeaderRightAvatar';
import Notifications from '../screens/Notifications/Notifications';
const Stack = createNativeStackNavigator();
const StackNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerRight: () => <HeaderRightAvatar />,
        headerStyle: { backgroundColor: colors.background.primaryGreen },
        headerTintColor: '#ffffff',

      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeStack}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="AddItemsModal"
        component={AddItemsModal}
        options={{
          headerTintColor: '#ffffff',
          headerShown: true
        }}

      />
      <Stack.Screen
        name="NotificationsScreen"
        component={Notifications}
        options={{
          title: "Notifications",
          headerShown: false,
          headerStyle: {
          }
        }}
      />
      <Stack.Screen
        name="AccountsScreen"
        component={AccountsScreen}

        options={{
          headerShown: true
        }}
      />
    </Stack.Navigator>
  );
};

export default StackNavigation;
