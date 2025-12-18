import { View, Text, StyleSheet } from "react-native"
import colors from "../constants/colors"
import { formatDateTime } from "../constants/reusableFunctions"

interface Transaction {
    id: string
    title: string
    date: string
    category: string
    amount: number
    type: "income" | "expense"
    icon: string
}

interface TransactionItemProps {
    transaction: Transaction
}

const TransactionItem = ({ transaction }: TransactionItemProps) => {
    const getIconBackgroundColor = (type: string) => {
        switch (type) {
            case "income":
                return colors.blueButtons.primary
            case "expense":
                return colors.blueButtons.secondary
            default:
                return colors.blueButtons.ternary
        }
    }

    return (
        <View style={styles.container}>
            <View style={[styles.iconContainer, { backgroundColor: getIconBackgroundColor(transaction.type) }]}>
                <Text style={styles.icon}>{transaction.icon}</Text>
            </View>
            <View style={styles.detailsContainer}>
                <Text style={styles.title}>{transaction.title}</Text>
                <Text style={styles.date}>{formatDateTime(transaction.date)}</Text>
            </View>

            <View style={styles.categoryContainer}>
                <Text style={styles.category}>{transaction.category}</Text>
            </View>

            <View style={styles.amountContainer}>
                <Text
                    style={[
                        styles.amount,
                        { color: transaction.type === "income" ? colors.text.textPrimary : colors.blueButtons.ternary },
                    ]}
                >
                    {transaction.type === "expense" ? "-" : ""}${Math.abs(transaction.amount).toLocaleString()}
                </Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 15,
        paddingHorizontal: 5,
        marginBottom: 10,
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 15,
    },
    icon: {
        fontSize: 20,
    },
    detailsContainer: {
        flex: 2,
    },
    title: {
        fontSize: 16,
        fontWeight: "600",
        color: colors.text.textPrimary,
        marginBottom: 4,
    },
    date: {
        fontSize: 14,
        color: colors.blueButtons.ternary,
        opacity: 0.6,
        fontWeight: '900',

    },
    categoryContainer: {
        flex: 1,
        alignItems: "center",
    },
    category: {
        fontSize: 14,
        color: colors.text.textPrimary,
        opacity: 0.7,
    },
    amountContainer: {
        flex: 1,
        alignItems: "flex-end",

    },
    amount: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    separator: {
        backgroundColor: 'blue',
        height: 30,
        width: 1
    }
})

export default TransactionItem
