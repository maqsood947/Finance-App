export interface Expense {
  $id: string;
  title: string;
  date: string;
  category: string;
  amount: number;
  description?: string;
  userId: string;
  $createdAt?: string;
}