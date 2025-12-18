import React from 'react';
import { AppwriteProvider } from './src/contexts/AppwriteContext';
import { Router } from '../FinanceApp/src/Navigation/Router';
import { ExpenseProvider } from './src/contexts/ExpensesContext';

export type RootStackParamList = {
  HomeScreen: undefined;
  AnalysisScreen: undefined;
  ProfileScreen: undefined;
  AddItemsModal: undefined
  NotificationsScreen: undefined;
};

export default function App() {
  return (
    <AppwriteProvider>
      <ExpenseProvider>
        <Router />
      </ExpenseProvider>
    </AppwriteProvider>
  );
}
