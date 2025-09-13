import { useContext } from "react";
import { ExpenseContext } from "../contexts/ExpensesContext";


export function useExpense(){
    const context = useContext(ExpenseContext)


    if (!context) {
        throw new Error( 'useExpense should be used inside userContext')
        
    }
    return context
}