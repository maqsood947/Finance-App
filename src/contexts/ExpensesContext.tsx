import { createContext, ReactNode, useContext, useState } from "react";
import { databases } from "../appwriteServices/appwriteClient";
import AppwriteService from '../appwriteServices/service';

import { ID, Models, Permission, Role } from "appwrite";
import { AppwriteContext } from "./AppwriteContext";
import { Expense } from "../types/expense";
import { Query } from 'appwrite';


interface ExpenseContextType {
    expenses: Expense[];
    fetchExpenses: () => Promise<Expense[] | undefined>;
    fetchExpenseById: (id: string) => void;
    createExpense: (data: Omit<Expense, '$id' | '$createdAt'>) => Promise<Models.Document | undefined>;
    deleteExpense: (id: string) => void;
}



const DATABASE_ID = "6862449d001769606e89"
const COLLECTION_ID = "686244ea002b3f0545b5"
// const DOCUMENT_ID = ''

export const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const ExpenseProvider = ({ children }: { children: ReactNode }) => {
    const { currentUser } = useContext(AppwriteContext);
    const [expenses, setExpenses] = useState<Expense[]>([]);

    async function fetchExpenses() {
        try {
            if (!currentUser || !currentUser?.$id) {
                throw new Error("User not logged in");
            }

            const response = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID,
                [
                    Query.equal('userId', currentUser.$id) // <-- filter only current user's expenses
                ]);


            setExpenses(response.documents);
            return response.documents;
        } catch (error) {
            // console.error("fetchExpenses Error:", error.message);
        }
    }


    async function fetchExpenseById(id: string) {
        try {

        } catch (error) {
            console.error(error.message)
        }

    }


    async function createExpense(data) {
        console.log("Current User in ExpenseContext:", currentUser);

        try {

            if (!currentUser || !currentUser?.$id) {
                throw new Error("User is not logged in");
            }
            const createNewExpense = await databases.createDocument(
                DATABASE_ID,
                COLLECTION_ID,
                ID.unique(),
                { ...data, userId: currentUser?.$id },
                [
                    Permission.read(Role.user(currentUser?.$id)),
                    Permission.write(Role.user(currentUser?.$id)),
                    Permission.delete(Role.user(currentUser?.$id))

                ])
            return createNewExpense;

        } catch (error) {
            console.error(error.message);

        }

    }


    async function deleteExpense(id) {
        try {

        } catch (error) {
            console.error(error.message)
        }

    }

    return (

        <ExpenseContext.Provider value={{ expenses, fetchExpenseById, fetchExpenses, deleteExpense, createExpense }}>
            {children}
        </ExpenseContext.Provider>
    )


}