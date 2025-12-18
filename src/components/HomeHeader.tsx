import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import colors from "../constants/colors"

const HomeHeader = () => {
    return (
        <View style={styles.container}>
            <View style={styles.leftSection}>
                <Text style={styles.greeting}>Hi, Welcome Back</Text>
                <Text style={styles.subGreeting}>Good Morning</Text>
            </View>
            <TouchableOpacity style={styles.notificationButton}>
                <View style={styles.notificationIcon}>
                    <Text style={styles.bellIcon}>🔔</Text>
                </View>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 20,
    },
    leftSection: {
        flex: 1,
    },
    greeting: {
        fontSize: 24,
        fontWeight: "bold",
        color: colors.text.textWhite,
        marginBottom: 4,
    },
    subGreeting: {
        fontSize: 16,
        color: colors.text.textWhite,
        opacity: 0.8,
    },
    notificationButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        justifyContent: "center",
        alignItems: "center",
    },
    notificationIcon: {
        width: 24,
        height: 24,
        justifyContent: "center",
        alignItems: "center",
    },
    bellIcon: {
        fontSize: 18,
        color: colors.text.textWhite,
    },
})

export default HomeHeader
