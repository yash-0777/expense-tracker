import { useEffect, useState } from "react";
import { fetchExpenses, addExpense, deleteExpense } from "./api";
import AddExpense from "./components/AddExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";

function App() {
  const [expenses, setExpenses] = useState([]);

  // Load expenses on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("Fetching expenses...");
        const data = await fetchExpenses();
        setExpenses(data);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    fetchData();
  }, []);

  // Add expense
  const handleAdd = async (expense) => {
    const newExpense = await addExpense(expense);
    setExpenses((prev) => [...prev, newExpense]);
  };

  // Delete expense
  const handleDelete = async (id) => {
    await deleteExpense(id);
    setExpenses((prev) => prev.filter((e) => expenses._id !== id));
  };

  return (
    <div className="p-4">
      <AddExpense onAdd={handleAdd} />
      <ExpenseList expenses={expenses} onDelete={handleDelete} />
      <Summary expenses={expenses} />
    </div>
  );
}

export default App;
