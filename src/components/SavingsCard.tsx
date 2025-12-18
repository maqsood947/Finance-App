import { View, Text, StyleSheet, Image } from "react-native"
import colors from "../constants/colors"
import Images from "../constants/Images";

const SavingsCard = () => {



    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.leftSection}>
                    <View style={styles.iconContainer}>
                        <Image source={Images.car} style={styles.carIcon} />
                    </View>
                    <Text style={styles.savingsText}>Savings{"\n"}On Goals</Text>
                </View>
                <View style={styles.separator} />
                <View>
                    <View style={styles.statItem}>
                        <View style={styles.statHeader}>
                            <Image source={Images.salary} style={styles.moneyIcon} />
                            <View style={styles.statText}>
                                <Text style={styles.statLabel}>Revenue Last Week</Text>

                                <Text style={styles.statValue}>$4,000.00</Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.itemSeparator} />
                    <View style={styles.statItem}>
                        <View style={styles.statHeader}>
                            <Image source={Images.food} style={styles.foodIcon} />
                            <View style={styles.statText}>
                                <Text style={styles.statLabel}>Food Last Week</Text>
                                <Text style={styles.statValue}>-$100.00</Text>
                            </View>

                        </View>
                    </View>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 10,
        marginVertical: 10,
    },
    card: {
        backgroundColor: colors.background.primaryGreen,
        borderRadius: 30,
        padding: 10,
        flexDirection: "row",
        alignItems: "center",
    },
    leftSection: {
        flex: 1,
        alignItems: "center",
        maxWidth: 100,
        height: 100,
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderLeftWidth: 3,
        borderRightWidth: 3,
        borderBottomWidth: 3,
        borderTopWidth: 3,
        borderTopColor: colors.background.primaryWhite,
        borderBottomColor: colors.blueButtons.ternary,
        borderLeftColor: colors.background.primaryWhite,
        borderRightColor: colors.blueButtons.ternary,
        borderRadius: 100,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 10,
    },
    icon: {
        fontSize: 24,
    },
    savingsText: {
        fontSize: 14,
        fontWeight: "600",
        color: colors.text.textPrimary,
        textAlign: "center",
        lineHeight: 18,
    },
    separator: {
        width: 2,
        height: 100,
        backgroundColor: colors.background.primaryWhite,
        marginHorizontal: 15,
        borderRadius: 100,
    },

    statItem: {
        paddingVertical: 10,
    },
    statHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    statLabel: {
        fontSize: 12,
        color: colors.text.textPrimary,
        opacity: 0.7,
    },
    statValue: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.text.textPrimary,
    },
    itemSeparator: {
        height: 2,
        marginVertical: 3,
        backgroundColor: colors.background.primaryWhite,
    },
    carIcon: {
        width: 40,
        height: 25,
    },
    moneyIcon: {
        width: 30,
        height: 30,
        marginRight: 15,
    },
    foodIcon: {
        width: 24,
        height: 41,
        marginRight: 15,

    },

    statText: {
        flexDirection: "column",
    }
})

export default SavingsCard
