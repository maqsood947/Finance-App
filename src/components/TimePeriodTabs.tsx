import { View, Text, TouchableOpacity, StyleSheet } from "react-native"
import colors from "../constants/colors"

interface TimePeriodTabsProps {
    selectedPeriod: string
    onPeriodChange: (period: string) => void
}

const TimePeriodTabs = ({ selectedPeriod, onPeriodChange }: TimePeriodTabsProps) => {
    const periods = ["Daily", "Weekly", "Monthly"]

    return (
        <View style={styles.container}>
            {periods.map((period) => (
                <TouchableOpacity
                    key={period}
                    style={[styles.tab, selectedPeriod === period && styles.activeTab]}
                    onPress={() => onPeriodChange(period)}
                >
                    <Text style={[styles.tabText, selectedPeriod === period && styles.activeTabText]}>{period}</Text>
                </TouchableOpacity>
            ))}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        backgroundColor: colors.background.secondaryGreen,
        borderRadius: 25,
        padding: 2,
        marginVertical: 10,
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: "center",
        borderRadius: 20,
    },
    activeTab: {
        backgroundColor: colors.background.primaryGreen,
    },
    tabText: {
        fontSize: 14,
        fontWeight: "500",
        color: colors.text.textPrimary,
        opacity: 0.6,
    },
    activeTabText: {
        color: colors.text.textWhite,
        opacity: 1,
        fontWeight: "600",
    },
})

export default TimePeriodTabs
