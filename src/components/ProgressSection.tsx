import { View, Text, StyleSheet } from "react-native"
import colors from "../constants/colors"

const ProgressSection = () => {
    const progressPercentage = 30
    const totalBudget = 20000

    return (
        <View style={styles.container}>
            <View style={styles.barStyle}>
                <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: `${progressPercentage}%` }]} />
                    <Text style={styles.progressText}>{progressPercentage}%</Text>
                    <Text style={styles.budgetText}>${totalBudget.toLocaleString()}.00</Text>
                </View>
            </View>
            <Text style={styles.statusText}>{progressPercentage}% Of Your Expenses, Looks Good.</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        marginBottom: 20,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
    },
    barStyle: {
        width: '100%',
        alignItems: 'center',
        marginBottom: 10,
        maxWidth: 350
    },
    progressBar: {
        width: '100%',
        height: 27,
        backgroundColor: colors.background.primaryWhite,
        borderRadius: 20,
        overflow: 'hidden',
        position: 'relative',
        justifyContent: 'center',
    },
    progressFill: {
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        backgroundColor: colors.text.textPrimary,
        borderRadius: 20,
    },
    progressText: {
        position: 'absolute',
        color: colors.text.textWhite,
        fontWeight: "bold",
        fontSize: 13,
        left: 20,
    },

    budgetText: {
        position: 'absolute',
        right: 12,
        color: colors.text.textPrimary,
        fontWeight: "bold",
        fontSize: 13,
    },
    statusText: {
        color: colors.text.textWhite,
        fontSize: 14,
        textAlign: "center",
        opacity: 0.9,
    },
})

export default ProgressSection
