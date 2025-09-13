import { Button, StyleSheet, Text } from 'react-native';
import { View } from 'react-native';
import { RootStackParamList } from '../../../App'
import { useNavigation } from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack'
import SummaryContent from '../../components/SummaryContent';
import colors from '../../constants/colors';




export default function AccountsScreen() {

  
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
    return (

        <View style={styles.container}>

<View style={styles.secondaryContainer}>
    
    
    </View>  



        </View>
    );
};

const styles = StyleSheet.create({
    container: {
          flex: 1,
    backgroundColor: colors.background.primaryGreen,
    height: '100%'  

    },

secondaryContainer:{
       paddingTop: 50,
    paddingHorizontal: 20,
    height: '100%',
    backgroundColor: colors.background.primaryWhite,
    width: '100%',
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    
},


});
