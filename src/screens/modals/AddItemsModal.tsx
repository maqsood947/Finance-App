
"use client"

import { Modal, StyleSheet, Text, TextInput, TouchableOpacity, View, ScrollView, Platform } from "react-native"
import { useContext, useState } from "react"
import DateTimePicker from "@react-native-community/datetimepicker"
import Icon from "react-native-vector-icons/Ionicons"
import { ExpenseContext } from "../../contexts/ExpensesContext"
import { AppwriteContext } from "../../contexts/AppwriteContext"
import Colors from "../../constants/colors"
import { Expense } from "../../types/expense"
import AppButton from "../../components/AppButton"

interface IProps {
  modalVisible: boolean
  setModalVisible: (visible: boolean) => void
}

const AddItemsModal = ({ modalVisible, setModalVisible }: IProps) => {
  const [title, setTitle] = useState("")
  const [date, setDate] = useState(new Date())
  const [category, setCategory] = useState("")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false)

  const { createExpense, fetchExpenses } = useContext(ExpenseContext)
  const { currentUser } = useContext(AppwriteContext)

  const categories = ["Food", "Transport", "Entertainment", "Utilities", "Other"]

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === "android") {
      setShowDatePicker(false)
    }
    if (selectedDate) {
      setDate(selectedDate)
    }
  }

  const formatDate = (dateObj: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
    return dateObj.toLocaleDateString("en-US", options)
  }

  const handlePress = async () => {
    if (!title || !date || !category || !amount) {
      console.warn("[v0] Missing required fields.")
      return
    }

    const parsedAmount = Number.parseFloat(amount)
    if (isNaN(parsedAmount)) {
      console.warn("[v0] Amount must be a number")
      return
    }

    const isoDate = date.toISOString()

    const newExpense = {
      title,
      date: isoDate,
      category,
      amount: parsedAmount,
      description,
      userId: currentUser?.$id,
    }

    try {
      console.log("[v0] Creating expense with data:", newExpense)
      await createExpense(newExpense)
      console.log("[v0] Expense created successfully")
      await fetchExpenses()

      // Reset form
      setTitle("")
      setDate(new Date())
      setCategory("")
      setAmount("")
      setDescription("")
      setModalVisible(false)
    } catch (err) {
      console.error("[v0] Failed to save expense:", err)
    }
  }

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setModalVisible(false)}>
            <Icon name="chevron-back" size={28} color={Colors.text.textWhite} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Add Expenses</Text>
          <TouchableOpacity>
            <Icon name="notifications" size={24} color={Colors.text.textWhite} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Date</Text>
            <View style={styles.dateInputContainer}>
              <Text style={styles.dateText}>{formatDate(date)}</Text>
              <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.calendarIcon}>
                <Icon name="calendar" size={20} color={Colors.background.primaryGreen} />
              </TouchableOpacity>
            </View>
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              onChange={handleDateChange}
            />
          )}

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Category</Text>
            <TouchableOpacity
              style={styles.dropdownContainer}
              onPress={() => setShowCategoryDropdown(!showCategoryDropdown)}
            >
              <Text style={[styles.dropdownText, !category && styles.placeholderText]}>
                {category || "Select the category"}
              </Text>
              <Icon
                name={showCategoryDropdown ? "chevron-up" : "chevron-down"}
                size={20}
                color={Colors.text.textTernary}
              />
            </TouchableOpacity>

            {showCategoryDropdown && (
              <View style={styles.dropdownMenu}>
                {categories.map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setCategory(cat)
                      setShowCategoryDropdown(false)
                    }}
                  >
                    <Text style={styles.dropdownItemText}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Amount</Text>
            <TextInput
              style={styles.input}
              placeholder="$0.00"
              placeholderTextColor={Colors.text.textTernary}
              keyboardType="decimal-pad"
              value={amount}
              onChangeText={setAmount}
            />
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Expense Title</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter expense title"
              placeholderTextColor={Colors.text.textTernary}
              value={title}
              onChangeText={setTitle}
            />
          </View>

          <View style={styles.fieldContainer}>
            <TextInput
              style={[styles.input, styles.descriptionInput]}
              placeholder="Enter Message"
              placeholderTextColor={Colors.text.textTernary}
              multiline
              numberOfLines={4}
              value={description}
              onChangeText={setDescription}
            />
          </View>

          <AppButton btnText="Save Expense" onPress={handlePress} />
        </ScrollView>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primaryGreen,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.text.textPrimary,
  },
  content: {
    flex: 1,
    backgroundColor: Colors.background.primaryWhite,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.text.textPrimary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.background.secondaryGreen,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: Colors.text.textPrimary,
  },
  descriptionInput: {
    textAlignVertical: "top",
    paddingTop: 12,
    minHeight: 100,
  },
  dateInputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.background.secondaryGreen,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  dateText: {
    fontSize: 14,
    color: Colors.text.textPrimary,
    fontWeight: "500",
  },
  calendarIcon: {
    padding: 4,
  },
  dropdownContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.background.secondaryGreen,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  dropdownText: {
    fontSize: 14,
    color: Colors.text.textPrimary,
    fontWeight: "500",
  },
  placeholderText: {
    color: Colors.text.textTernary,
  },
  dropdownMenu: {
    backgroundColor: Colors.background.primaryWhite,
    borderRadius: 8,
    marginTop: 4,
    borderWidth: 1,
    borderColor: Colors.background.secondaryGreen,
    overflow: "hidden",
  },
  dropdownItem: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.background.secondaryGreen,
  },
  dropdownItemText: {
    fontSize: 14,
    color: Colors.text.textPrimary,
  },
  saveButton: {
    backgroundColor: Colors.background.primaryGreen,
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 24,
    marginBottom: 20,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.text.textWhite,
  },
})

export default AddItemsModal







// import {
//   Button,
//   Modal,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import React, { useContext, useState } from "react";
// import { NativeStackNavigationProp } from "@react-navigation/native-stack";
// import { RootStackParamList } from "../../../App";
// import { useNavigation } from "@react-navigation/native";
// import { ExpenseContext } from "../../contexts/ExpensesContext";
// import Colors from "../../constants/colors";
// import { AppwriteContext } from "../../contexts/AppwriteContext";
// import { Expense } from "../../types/expense";

// interface IProps {
//   modalVisible: boolean;
//   setModalVisible: (visible: boolean) => void;
// }

// const AddItemsModal = ({ modalVisible, setModalVisible }: IProps) => {
//   const navigation =
//     useNavigation<NativeStackNavigationProp<RootStackParamList>>();
//   const [title, setTitle] = useState("");
//   const [date, setDate] = useState("");
//   const [category, setCategory] = useState("");
//   const [amount, setAmount] = useState("");
//   const [description, setDescription] = useState("");

//   const { createExpense } = useContext<any>(ExpenseContext);
//   const { currentUser } = useContext(AppwriteContext);

//   const handlePress = async () => {
//     if (!title || !date || !category || !amount) {
//       console.warn("Missing required fields.");
//       return;
//     }

//     const parsedAmount = parseFloat(amount);
//     if (isNaN(parsedAmount)) {
//       console.warn("Amount must be a number");
//       return;
//     }

//     const parsedDate = new Date(date);
//     if (isNaN(parsedDate.getTime())) {
//       console.warn("Invalid date format. Use YYYY-MM-DD");
//       return;
//     }

//     const isoDate = parsedDate.toISOString();

//     const newExpense = {
//       title,
//       date: isoDate,
//       category,
//       amount: parsedAmount,
//       description,
//       userId: currentUser?.$id,
//     };

//     try {
//       await createExpense(newExpense);
//       setModalVisible(false);
//       setTitle("");
//       setDate("");
//       setCategory("");
//       setAmount("");
//       setDescription("");
//       console.log("Added expense:", newExpense);
//     } catch (err) {
//       console.error("Failed to save expense:", err);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Modal animationType="slide" transparent={true} visible={modalVisible}>
//         <View style={styles.modalContainer}>
//           <View style={styles.modalView}>
//             <Text style={styles.modalTitle}>Add Item</Text>

//             <TextInput
//               placeholder="Title"
//               placeholderTextColor={"#fff"}
//               style={styles.input}
//               value={title}
//               onChangeText={setTitle}
//             />

//             <TextInput
//               placeholder="Date (YYYY-MM-DD)"
//               placeholderTextColor={"#fff"}
//               style={styles.input}
//               value={date}
//               onChangeText={setDate}
//             />

//             <TextInput
//               placeholder="Category"
//               placeholderTextColor={"#fff"}
//               style={styles.input}
//               value={category}
//               onChangeText={setCategory}
//             />

//             <TextInput
//               placeholder="Amount"
//               placeholderTextColor={"#fff"}
//               style={styles.input}
//               keyboardType="numeric"
//               value={amount}
//               onChangeText={setAmount}
//             />

//             <TextInput
//               placeholder="Description"
//               placeholderTextColor={"#fff"}
//               style={styles.input}
//               value={description}
//               onChangeText={setDescription}
//             />

//             <View style={styles.modalButtons}>
//               <TouchableOpacity
//                 style={styles.cancelButton}
//                 onPress={() => setModalVisible(false)}
//               >
//                 <Text style={styles.cancelButtonText}>Cancel</Text>
//               </TouchableOpacity>

//               <TouchableOpacity onPress={handlePress} style={styles.saveButton}>
//                 <Text style={styles.saveButtonText}>Save</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </Modal>

//       {/* <Button title="Open Modal" onPress={() => setModalVisible(true)} /> */}
//     </View>
//   );
// };

// export default AddItemsModal;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#023C4D",
//     height: "80%",
//   },
//   modalContainer: {
//     alignSelf: "center",
//     borderRadius: 15,
//     backgroundColor: Colors.background.primaryGreen,
//     paddingHorizontal: 40,
//     paddingVertical: 20,
//     marginVertical: 80,
//     elevation: 3,
//   },
//   modalView: {
//     alignItems: "center",
//   },
//   modalTitle: {
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: "bold",
//     marginBottom: 10,
//   },
//   input: {
//     width: "100%",
//     marginBottom: 22,
//     borderBottomColor: "#fff",
//     borderBottomWidth: 0.5,
//     color: "#fff",
//   },
//   modalButtons: {
//     gap: 30,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "flex-end",
//     paddingHorizontal: 20,
//     marginTop: 20,
//   },
//   cancelButton: {
//     borderWidth: 0.5,
//     borderColor: "white",
//     borderRadius: 5,
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     backgroundColor: "transparent",
//     marginRight: 10,
//   },
//   cancelButtonText: {
//     color: "white",
//     fontSize: 16,
//     fontWeight: "bold",
//     textAlign: "center",
//   },
//   saveButton: {
//     backgroundColor: "#187bcd",
//     borderRadius: 5,
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     elevation: 3,
//   },
//   saveButtonText: {
//     color: "white",
//     fontSize: 16,
//     fontWeight: "bold",
//     textAlign: "center",
//   },
// });
