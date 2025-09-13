import { StyleSheet, ScrollView, View, Text, Button, FlatList } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { HomeStackParamList } from '../../Navigation/HomeStack';
import colors from '../../constants/colors';
import SummaryContainer from '../../components/SummaryContainer';
import AddItemsModal from '../modals/AddItemsModal';
import { ExpenseContext } from '../../contexts/ExpensesContext';
import { AppwriteContext } from '../../contexts/AppwriteContext';
import { Expense } from '../../types/expense';

type HomeScreenNavigationProp = NavigationProp<
  HomeStackParamList,
  'HomeScreen'
>;
const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [modalVisible, setModalVisible] = useState(false)
  const { expenses, fetchExpenses } = useContext<any>(ExpenseContext);



  const { currentUser } = useContext(AppwriteContext);



  const onPress = () => {

  }

  useEffect(() => {
    fetchExpenses();
  }, []);

  const renderItem = ({ item }: any) => (
    <View style={styles.itemContainer}>
      <View style={[styles.box, styles.borderRight]}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.date}>{new Date(item.date).toLocaleDateString()}</Text>
      </View>
      <View style={[styles.box, styles.borderRight]}>
        <Text style={styles.category}> {item.category}</Text>
      </View>
      <View style={styles.box}>
        <Text style={styles.amount}>${item.amount}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <SummaryContainer onPress={onPress} />
      {/* <AddItemsModal modalVisible={modalVisible} setModalVisible={setModalVisible} /> */}
      <Button onPress={() => setModalVisible(true)} title='modal' />

      <View style={styles.formContainer}>

        <FlatList
          data={expenses}
          keyExtractor={(item) => item.$id}
          renderItem={renderItem}
          scrollEnabled={true}
        />

      </View>
      {/* <DatePicker date={new Date(Date.now())} onDateChange={(date)=>{console.log(date)}} mode='datetime'/> */}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    // flex: 1,
    backgroundColor: colors.background.primaryGreen,
    height: '100%'

  },
  formContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    height: '100%',
    backgroundColor: colors.background.primaryWhite,
    width: '100%',
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,

  },
  addButton: {
    position: 'absolute',
    right: 20,
    bottom: 35,
  },
  addButtonText: {
    color: '#a9a9a9',
  },
  itemContainer: {
    flexDirection: 'row',
    paddingHorizontal: 5,
    paddingVertical: 10,
    marginVertical: 5,

  },

  box: {
    flex: 1,
    padding: 12,
    justifyContent: "center",
    alignItems: "center",
    height: 45
  },
  borderRight: {
    borderRightWidth: 2,
    borderRightColor: colors.background.primaryGreen,
  },

  title: {


  },

  date: {

  },

  amount: {

  },

  category: {

  }


});
export default HomeScreen;
