export interface ExpenseItem {
  id: string;
  description: string;
  amount: number;
  category: ExpenseFilter;
}

export type ExpenseFilter = "all" | "groceries" | "entertainment" | "utilities"
