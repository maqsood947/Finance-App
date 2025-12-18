import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import StackNavigation from './StackNavigation';
import { Image, Text, View } from 'react-native';
import { StyleSheet } from 'react-native';
import AnalysisScreen from '../screens/analysis/Analysis';
import colors from '../constants/colors';
import Images from '../constants/Images';
import Categories from '../screens/categories/Categories';
import ProfileScreen from '../screens/profile/Profile';
import HeaderRightAvatar from '../components/HeaderRightAvatar';
import HeaderLeft from '../components/HeaderLeft';
import TransactionsScreen from '../screens/accounts/Transactions';

const Tab = createBottomTabNavigator();
function TabNavigation() {
  return (
    <Tab.Navigator
      initialRouteName='StackNavigation'
      screenOptions={{
        headerRight: () => <HeaderRightAvatar />,
        tabBarStyle: {
          display: 'flex',
          backgroundColor: colors.background.secondaryGreen,
          height: 80,
          borderTopEndRadius: 40,
          borderTopLeftRadius: 40,
          justifyContent: 'center',
          alignItems: 'center',
          paddingTop: 20,
        },
      }}>

      <Tab.Screen name='StackNavigation' component={StackNavigation}
        options={{
          headerRight: () => <HeaderRightAvatar />,
          headerLeft: () => <HeaderLeft />,

          headerTintColor: colors.text.textPrimary,
          headerStyle: { backgroundColor: colors.background.primaryGreen, elevation: 0 },
          headerShown: true,
          title: "",

          tabBarIcon: ({ focused }) => (
            <View style={[{ backgroundColor: focused ? colors.background.primaryGreen : 'transparent' }, styles.iconBackground]}>
              <Image source={Images.home} style={{ height: 32, width: 26 }} />
            </View>
          ),

        }}
      />


      <Tab.Screen name="Analysis" component={AnalysisScreen} options={{

        title: 'Analysis',
        tabBarLabel: " ",
        headerShown: true,
        headerTintColor: colors.text.textPrimary,
        headerStyle: { backgroundColor: colors.background.primaryGreen, elevation: 0 },
        tabBarIcon: ({ focused }) => (
          <View style={[{ backgroundColor: focused ? colors.background.primaryGreen : 'transparent' }, styles.iconBackground]}>
            <Image source={Images.analysis} style={{ height: 31, width: 31 }} />
          </View>
        ),
      }} />

      <Tab.Screen name="Transaction" component={TransactionsScreen} options={{
        title: 'Transactions',
        tabBarLabel: " ",
        headerShown: true,
        headerTintColor: colors.text.textPrimary,
        headerStyle: { backgroundColor: colors.background.primaryGreen, elevation: 0 },
        tabBarIcon: ({ focused }) => (
          <View style={[{ backgroundColor: focused ? colors.background.primaryGreen : 'transparent' }, styles.iconBackground]}>

            <Image source={Images.transactions} style={{ height: 28, width: 35 }} />
          </View>
        ),
      }} />
      <Tab.Screen name="Category" component={Categories} options={{

        title: 'Categories',
        tabBarLabel: " ",
        headerShown: true,
        headerTintColor: colors.text.textPrimary,
        headerStyle: { backgroundColor: colors.background.primaryGreen, elevation: 0 },
        tabBarIcon: ({ focused }) => (
          <View style={[{ backgroundColor: focused ? colors.background.primaryGreen : 'transparent' }, styles.iconBackground]}>

            <Image source={Images.category} style={{ height: 30, width: 30 }} />
          </View>
        ),
      }} />


      <Tab.Screen name="Profile" component={ProfileScreen} options={{
        title: "Profile",
        tabBarLabel: " ",
        headerShown: true,
        headerTintColor: colors.text.textPrimary,
        headerStyle: { backgroundColor: colors.background.primaryGreen, elevation: 0 },
        tabBarIcon: ({ focused }) => (
          <View style={[{ backgroundColor: focused ? colors.background.primaryGreen : 'transparent' }, styles.iconBackground]}>

            <Image source={Images.profile} style={{ height: 33, width: 28 }} />
          </View>
        ),

      }} />






    </Tab.Navigator>
  );
}
const styles = StyleSheet.create({
  addButton: {
    backgroundColor: '#023C4D',
    height: 40,
    width: 100,
    alignItems: 'center',
    justifyContent: "center",
    borderRadius: 50,
    borderWidth: 1,
    opacity: 1,
  },
  // iconBackground: {
  //   backgroundColor: '#023C4D',
  //   height: 50,
  //   width: 50,
  //   display: 'flex',
  //   alignItems: "center",
  //   borderRadius: 50,
  //   justifyContent: 'center',
  //   elevation: 3

  // },

  iconBackground: {
    height: 45,
    width: 45,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15

  }


})

export default TabNavigation;