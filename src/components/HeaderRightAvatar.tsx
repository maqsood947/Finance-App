import { Image, Pressable, StyleSheet } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import Images from '../constants/Images'

const HeaderRightAvatar = () => {
  const navigation = useNavigation<any>();

  return (
    <Pressable
      style={styles.container}
      onPress={() =>
        navigation.navigate('StackNavigation', {
          screen: 'NotificationsScreen',
        })
      }
    >
      <Image
        style={styles.IconImages}
        source={Images.notification}
      />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    height: 30,
    width: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  IconImages: {
    height: 30,
    width: 30,
  },
})

export default HeaderRightAvatar
