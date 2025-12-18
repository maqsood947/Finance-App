"use client"

import { useState } from "react"
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Dimensions } from "react-native"
import Icon from "react-native-vector-icons/Ionicons"
import SummaryContainer from "../../components/SummaryContainer"
import colors from "../../constants/colors"
import ProgressSection from "../../components/ProgressSection"

const { width } = Dimensions.get("window")

const mockData = {
  weeklyData: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    incomeData: [8, 4, 12, 6, 15, 3, 9],
    expenseData: [3, 2, 5, 4, 8, 2, 4],
  },
  totalBalance: 7783.0,
  totalExpense: 1187.4,
  totalIncome: 4120.0,
  expensePercentage: 30,
  expenseLimit: 20000.0,
}

const CustomBarChart = ({ data }: { data: any }) => {
  const maxValue = Math.max(...data.incomeData, ...data.expenseData)
  const chartHeight = 160

  return (
    <View style={styles.customChart}>
      <View style={styles.yAxisLabels}>
        <Text style={styles.yAxisLabel}>15k</Text>
        <Text style={styles.yAxisLabel}>10k</Text>
        <Text style={styles.yAxisLabel}>5k</Text>
        <Text style={styles.yAxisLabel}>1k</Text>
      </View>

      <View style={styles.chartArea}>
        <View style={styles.barsContainer}>
          {data.labels.map((label: string, index: number) => {
            const incomeHeight = (data.incomeData[index] / maxValue) * chartHeight
            const expenseHeight = (data.expenseData[index] / maxValue) * chartHeight

            return (
              <View key={label} style={styles.barGroup}>
                <View style={styles.barPair}>
                  <View style={[styles.incomeBar, { height: incomeHeight }]} />
                  <View style={[styles.expenseBar, { height: expenseHeight }]} />
                </View>
                <Text style={styles.barLabel}>{label}</Text>
              </View>
            )
          })}
        </View>
      </View>
    </View>
  )
}

export default function AnalysisScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState("Daily")
  const periods = ["Daily", "Weekly", "Monthly", "Year"]

  return (
    <View style={styles.container}>
                      <SummaryContainer  />
      <ProgressSection />

    
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>

        <View style={styles.tabContainer}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period}
              style={[styles.tab, selectedPeriod === period && styles.activeTab]}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text style={[styles.tabText, selectedPeriod === period && styles.activeTabText]}>{period}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.chartContainer}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Income & Expenses</Text>
            <View style={styles.chartIcons}>
              <TouchableOpacity style={styles.chartIcon}>
                <Icon name="search" size={20} color="#22c55e" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.chartIcon}>
                <Icon name="menu" size={20} color="#22c55e" />
              </TouchableOpacity>
            </View>
          </View>

          <CustomBarChart data={mockData.weeklyData} />
        </View>

        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryIcon}>
              <Icon name="trending-up" size={24} color="#22c55e" />
            </View>
            <Text style={styles.summaryLabel}>Income</Text>
            <Text style={styles.summaryAmount}>${mockData.totalIncome.toLocaleString()}</Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryIcon}>
              <Icon name="trending-down" size={24} color="#3b82f6" />
            </View>
            <Text style={styles.summaryLabel}>Expense</Text>
            <Text style={styles.summaryAmount}>${mockData.totalExpense.toLocaleString()}</Text>
          </View>
        </View>

        <View style={styles.targetsContainer}>
          <Text style={styles.targetsTitle}>My Targets</Text>
          <View style={styles.targetsContent}>{/* Placeholder for targets - can be expanded later */}</View>
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primaryGreen,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,

  },
  headerContent: {
    backgroundColor: "red",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "white",
        backgroundColor: "green",

  },
  notificationButton: {
    padding: 8,
  },
  balanceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
        backgroundColor: "red",

  },
  balanceCard: {
    flex: 1,
    marginRight: 10,
  },
  expenseCard: {
    flex: 1,
    marginLeft: 10,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  cardLabel: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    marginLeft: 6,
  },
  balanceAmount: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  expenseAmount: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  progressSection: {
    marginTop: 10,
  },
  progressBar: {
    height: 40,
    backgroundColor: "rgba(0,0,0,0.2)",
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  progressFill: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 20,
  },
  progressText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  progressAmount: {
    color: "white",
    fontSize: 16,
    marginLeft: "auto",
  },
  progressLabel: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
    textAlign: "center",
  },
  content: {
    flex: 1,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -20,
    paddingTop: 30,
    backgroundColor: colors.background.primaryWhite,
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#f1f5f9",
    borderRadius: 25,
    padding: 4,
    marginHorizontal: 20,
    marginBottom: 30,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: "#22c55e",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#64748b",
  },
  activeTabText: {
    color: "white",
  },
  chartContainer: {
    backgroundColor: "#f0f9f0",
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
  },
  chartHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1f2937",
  },
  chartIcons: {
    flexDirection: "row",
  },
  chartIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  chartWrapper: {
    alignItems: "center",
  },
  summaryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  summaryCard: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 20,
  },
  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#f8f9fa",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 4,
  },
  summaryAmount: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1f2937",
  },
  targetsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  targetsTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 15,
  },
  targetsContent: {
    height: 60,
    backgroundColor: "#f0f9f0",
    borderRadius: 15,
  },
  customChart: {
    flexDirection: "row",
    height: 180,
    paddingHorizontal: 10,
  },
  yAxisLabels: {
    justifyContent: "space-between",
    paddingVertical: 10,
    marginRight: 10,
  },
  yAxisLabel: {
    fontSize: 12,
    color: "#64748b",
    textAlign: "right",
  },
  chartArea: {
    flex: 1,
    justifyContent: "flex-end",
  },
  barsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
    height: 160,
  },
  barGroup: {
    alignItems: "center",
    flex: 1,
  },
  barPair: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 8,
  },
  incomeBar: {
    width: 12,
    backgroundColor: "#22c55e",
    borderRadius: 6,
    marginRight: 2,
    minHeight: 4,
  },
  expenseBar: {
    width: 12,
    backgroundColor: "#3b82f6",
    borderRadius: 6,
    marginLeft: 2,
    minHeight: 4,
  },
  barLabel: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 4,
  },
})







// import { StyleSheet, Text} from 'react-native';
// import { View } from 'react-native';

// export default function AnalysisScreen() {
//   return (
   
//       <View style={styles.container}>
 
          
//        <Text>hello this is analysis screen</Text>


//       </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     height: '100%',
//     width: '100%',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor:'#023C4D', 
//   },




//   appBar: {
//       backgroundColor: '#004e92',
//       justifyContent: 'space-between',
//       paddingHorizontal: 10,
//       elevation: 20,
//   },
//   summarycontent:{
//       backgroundColor: '#004e92',
//       justifyContent: 'space-between',
//       alignItems:"center",
//       paddingHorizontal: 10,
//       flex: 2,
//       flexDirection: "row" ,
//       elevation: 10,
//       width: 75,
//       height: 75,
//       borderWidth: 0.5,             // Thickness of the border
//       borderColor: 'white',     // Color of the border (e.g., Tomato color)
//       borderRadius: 10, 
      
//   },


//   summary: {
//       flexDirection: 'row',
//       justifyContent: 'space-between',
//       paddingHorizontal: 20,
//       paddingVertical: 20,
//       shadowColor: '#000',
//       shadowOffset: { width: 0, height: 4 },
//       shadowOpacity: 0.3,
//       shadowRadius: 4,
//   },
//   summaryItem: {
//       alignItems: 'center',
//   },
//   summaryText: {
//       color: 'white',
//       fontSize: 18,
//   },
//   summaryAmount: {
//       color: 'white',
//       fontSize: 16,
//       fontWeight: "300",
//   },
//   addItemContainer: {
//       flex: 1,
//       justifyContent: 'center',
//       alignItems: 'center',
//   },
//   addItemText: {
//       color: 'white',
//       fontSize: 15,
//       fontWeight:"200"
//   },
//   addButton: {
//       position: 'absolute',
//       right: 20,
//       bottom: 35,
//       width: 60,
//       height: 60,
//       borderRadius: 30,
//       borderColor: 'white',
//       borderWidth: 1.5,
//       backgroundColor: '#004e92',
//       justifyContent: 'center',
//       alignItems: 'center',
//   },
//   addButtonText: {
//       color: 'white',
//       fontSize: 36,
//   },
//   bottom: {
//       position: 'absolute',
//       left: 0,
//       right: 0,
//       bottom: 0,
//       backgroundColor: 'white',
//       justifyContent: 'space-around',
//   },
// });
