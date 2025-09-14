import React, { useEffect, useState } from "react";
import AddExpenseForm from "./component/AddExpenseForm.jsx";
import ExpenseList from "./component/ExpenseList.jsx";
import Summary from "./component/Summary.jsx";
import { fetchExpenses, addExpense, deleteExpense, getSummary } from "./api";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchExpenses();
      setExpenses(data);
      const s = await getSummary();
      setSummary(s);
    } catch (err) {
      console.error(err);
      alert("Failed to load expenses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleAdd = async (exp) => {
    try {
      const created = await addExpense(exp);
      setExpenses(prev => [created, ...prev]);
      const s = await getSummary();
      setSummary(s);
    } catch (err) {
      console.error(err);
      alert("Add failed");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this expense?")) return;
    try {
      await deleteExpense(id);
      setExpenses(prev => prev.filter(e => e._id !== id));
      const s = await getSummary();
      setSummary(s);
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 p-6 flex items-center justify-center">
      <div className="max-w-4xl w-full mx-auto backdrop-blur-lg bg-white/40 rounded-2xl shadow-2xl p-8">
        <h1 className="text-5xl font-extrabold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 animate-pulse drop-shadow-lg">
          Expense Tracker
        </h1>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/70 p-6 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300">
            <AddExpenseForm onAdd={handleAdd} />
          </div>
          <div className="bg-white/70 p-6 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300">
            <Summary summary={summary} expenses={expenses} loading={loading} />
          </div>
        </div>

        <div className="mt-10 bg-white/80 p-6 rounded-xl shadow-lg hover:scale-102 transition-transform duration-300">
          <ExpenseList expenses={expenses} onDelete={handleDelete} loading={loading} />
        </div>
      </div>
    </div>
  );
}
