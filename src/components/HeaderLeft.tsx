import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import colors from '../constants/colors'

const HeaderLeft = () => {

  const currentHour = new Date().getHours();

  const getGreeting = () => {
    if (currentHour >= 5 && currentHour < 12) {
      return 'Good Morning';
    } else if (currentHour >= 12 && currentHour < 17) {
      return 'Good Afternoon';
    } else {
      return 'Good Evening';
    }
  };     
  return (
    <View style={styles.container}>
        <Text style={styles.welcomeTxt}>Hi, Welcome Back</Text>
        <Text>{getGreeting()}</Text>
    </View>
  )
}

export default HeaderLeft

const styles = StyleSheet.create({
    container:{
        marginLeft: 20,
        marginTop: 20
    },

    welcomeTxt:{
        fontSize: 24,
        color: colors.text.textPrimary,
        fontWeight: 'bold'
    }
})