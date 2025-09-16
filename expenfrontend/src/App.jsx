import React, { useEffect, useState } from "react";
import AddExpenseForm from "./component/AddExpenseForm";
import ExpenseList from "./component/ExpenseList";
import Summary from "./component/Summary";
import { getExpenses, addExpense, deleteExpense } from "./api";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("Fetching expenses..."); // 👀 Debug log
        const data = await getExpenses();
        console.log("API response:", data);  // 👀 Debug log
        setExpenses(data.expenses || []);
        setSummary(data.summary || {});
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Could not load data from server.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h1>Expense Tracker ✅</h1>
      <AddExpenseForm
        onAdd={async (exp) => {
          const newExp = await addExpense(exp);
          setExpenses((prev) => [...prev, newExp]);
        }}
      />
      <ExpenseList
        expenses={expenses}
        onDelete={async (id) => {
          await deleteExpense(id);
          setExpenses((prev) => prev.filter((e) => e.id !== id));
        }}
      />
      <Summary summary={summary} expenses={expenses} />
    </div>
  );
}

export default App;
