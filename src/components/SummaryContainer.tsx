import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import colors from '../constants/colors'
import Images from '../constants/Images'
import { Colors } from 'react-native/Libraries/NewAppScreen'

interface IProps {
    onPress?: () => void

}




const SummaryContainer = ({ onPress }: IProps) => {
    return (
        <Pressable style={styles.container}
            onPress={onPress}>
            <View style={styles.primaryContainer}>
                <View style={styles.amountContainer} >
                    <View style={styles.iconText}>
                        <Image source={Images.income} style={styles.icon} />
                        <Text style={styles.title}>Total Balance</Text>
                    </View>
                    <Text style={styles.amount}> $7,783.00</Text></View>
                <Pressable>add balance</Pressable>
                <View style={styles.separator} />

                <View style={styles.amountContainer}>
                    <View style={styles.iconText}>
                        <Image source={Images.expense} style={styles.icon} /><Text style={styles.title}>Total Expense</Text>
                    </View>
                    <Text style={[styles.amount, { color: colors.blueButtons.ternary }]}>-$1.187.40</Text></View>
            </View>
        </Pressable>
    )
}

export default SummaryContainer

const styles = StyleSheet.create({

    container: {

    },
    primaryContainer: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 10,
        paddingVertical: 20,

    },
    amount: {
        color: '#ffff',
        fontSize: 24,
        fontWeight: 'bold'

    },
    title: {
        color: colors.text.textPrimary
    },
    amountContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginHorizontal: 20,
        gap: 5

    },
    iconText: {
        display: 'flex',
        flexDirection: 'row',
        gap: 5,
        alignItems: 'center'
    },
    icon: {
        height: 12,
        width: 12
    },

    separator: {
        height: 50,
        backgroundColor: colors.background.secondaryGreen,
        width: 2,
        marginHorizontal: 5
    }
})