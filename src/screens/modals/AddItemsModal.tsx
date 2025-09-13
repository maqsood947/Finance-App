import {
  Button,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useContext, useState } from "react";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../App";
import { useNavigation } from "@react-navigation/native";
import { ExpenseContext } from "../../contexts/ExpensesContext";
import Colors from "../../constants/colors";
import { AppwriteContext } from "../../contexts/AppwriteContext";

interface IProps {
  modalVisible: boolean;
  setModalVisible: (visible: boolean) => void;
}

const AddItemsModal = ({ modalVisible, setModalVisible }: IProps) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const { createExpense } = useContext(ExpenseContext);
  const { currentUser } = useContext(AppwriteContext);

  const handlePress = async () => {
    if (!title || !date || !category || !amount) {
      console.warn("Missing required fields.");
      return;
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount)) {
      console.warn("Amount must be a number");
      return;
    }

    const parsedDate = new Date(date);
    if (isNaN(parsedDate.getTime())) {
      console.warn("Invalid date format. Use YYYY-MM-DD");
      return;
    }

    const isoDate = parsedDate.toISOString();

    const newExpense = {
      title,
      date: isoDate,
      category,
      amount: parsedAmount,
      description,
      userId: currentUser?.$id,
    };

    try {
      await createExpense(newExpense);
      setModalVisible(false);
      setTitle("");
      setDate("");
      setCategory("");
      setAmount("");
      setDescription("");
      console.log("Added expense:", newExpense);
    } catch (err) {
      console.error("Failed to save expense:", err);
    }
  };

  return (
    <View style={styles.container}>
      <Modal animationType="slide" transparent={true} visible={modalVisible}>
        <View style={styles.modalContainer}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>Add Item</Text>

            <TextInput
              placeholder="Title"
              placeholderTextColor={"#fff"}
              style={styles.input}
              value={title}
              onChangeText={setTitle}
            />

            <TextInput
              placeholder="Date (YYYY-MM-DD)"
              placeholderTextColor={"#fff"}
              style={styles.input}
              value={date}
              onChangeText={setDate}
            />

            <TextInput
              placeholder="Category"
              placeholderTextColor={"#fff"}
              style={styles.input}
              value={category}
              onChangeText={setCategory}
            />

            <TextInput
              placeholder="Amount"
              placeholderTextColor={"#fff"}
              style={styles.input}
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
            />

            <TextInput
              placeholder="Description"
              placeholderTextColor={"#fff"}
              style={styles.input}
              value={description}
              onChangeText={setDescription}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={handlePress} style={styles.saveButton}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Button title="Open Modal" onPress={() => setModalVisible(true)} />
    </View>
  );
};

export default AddItemsModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#023C4D",
    height: "80%",
  },
  modalContainer: {
    alignSelf: "center",
    borderRadius: 15,
    backgroundColor: Colors.background.primaryGreen,
    paddingHorizontal: 40,
    paddingVertical: 20,
    marginVertical: 80,
    elevation: 3,
  },
  modalView: {
    alignItems: "center",
  },
  modalTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  input: {
    width: "100%",
    marginBottom: 22,
    borderBottomColor: "#fff",
    borderBottomWidth: 0.5,
    color: "#fff",
  },
  modalButtons: {
    gap: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: 20,
    marginTop: 20,
  },
  cancelButton: {
    borderWidth: 0.5,
    borderColor: "white",
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "transparent",
    marginRight: 10,
  },
  cancelButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  saveButton: {
    backgroundColor: "#187bcd",
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 20,
    elevation: 3,
  },
  saveButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});
