import { View, Text, StatusBar } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { NavigationContainer } from '@react-navigation/native'

import { AppwriteContext } from '../contexts/AppwriteContext';
import Loading from '../components/Loading';

//Routes
import TabNavigation from './TabNavigation';
import AuthStack from './AuthStack';
import colors from '../constants/colors';



export const Router = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const { appwrite, isLoggedIn, setIsLoggedIn } = useContext(AppwriteContext)

  useEffect(() => {
    appwrite
      .getCurrentUser()
      .then(response => {
        setIsLoading(false)
        if (response) {
          setIsLoggedIn(true)
        }
      })
      .catch(_ => {
        setIsLoading(false)
        setIsLoggedIn(false)
      })
  }, [appwrite, setIsLoggedIn])

  if (isLoading) {
    return <Loading />
  }

  return (
    <>
      <StatusBar backgroundColor={colors.background.primaryGreen} />
      <NavigationContainer>
        {isLoggedIn ? <TabNavigation /> : <AuthStack />}
      </NavigationContainer>
    </>

  )
}