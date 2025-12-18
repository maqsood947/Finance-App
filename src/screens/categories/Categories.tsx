import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import colors from '../../constants/colors'
import SummaryContainer from '../../components/SummaryContainer'
import AddItemsModal from '../modals/AddItemsModal'
import ProgressSection from '../../components/ProgressSection'

const Categories = () => {
  return (
    <View style={styles.container}>
      <SummaryContainer />
      <ProgressSection />
      <View style={styles.secondaryContainer}>


      </View>
      <Text>Categories screen</Text>
    </View>
  )
}

export default Categories

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primaryGreen,
    height: '100%'

  },
  secondaryContainer: {
    paddingTop: 50,
    paddingHorizontal: 20,
    height: '100%',
    backgroundColor: colors.background.primaryWhite,
    width: '100%',
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,

  },

})