import { useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Filter from "./components/Filter";
import { ExpenseItem } from "./types";
import type { ExpenseFilter } from "./types";

function App() {
  const [expenseList, setExpenseList] = useState<ExpenseItem[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<ExpenseFilter>("all");

  const handleDelete = (id: string) => {
    console.log("id", id);
    setExpenseList((prev) => prev.filter((expense) => expense.id !== id));
  };
  const handleSubmit = (item: ExpenseItem) => {
    setExpenseList((prev) => [...prev, item]);
    console.log(expenseList);
  };
  const handleSelect = (filter: ExpenseFilter) => {
    console.log("filter", filter);
    setSelectedFilter(filter);
  };

  const filteredList =
    selectedFilter === "all"
      ? expenseList
      : expenseList.filter((expense) => expense.category === selectedFilter);

  console.log("filteredList", filteredList);

  return (
    <div className="App">
      <ExpenseForm onSubmit={handleSubmit} />
      <Filter onSelect={handleSelect} />
      <ExpenseList expenseItems={filteredList} onDelete={handleDelete} />
    </div>
  );
}

export default App;
