import React, { useState } from "react";

export default function AddExpenseForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title || !amount || !category) {
      alert("Please fill title, amount and category");
      return;
    }
    onAdd({ title, amount: Number(amount), category, date });
    setTitle(""); setAmount(""); setCategory(""); setDate("");
  };

  return (
    <>
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-blue-700">
        <span role="img" aria-label="add">📝</span> Add Expense
      </h2>
      <form onSubmit={submit} className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-lg">🏷️</span>
          <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" className="w-full p-3 border-2 border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg">💸</span>
          <input value={amount} onChange={e=>setAmount(e.target.value)} type="number" step="0.01" placeholder="Amount" className="w-full p-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg">📂</span>
          <input value={category} onChange={e=>setCategory(e.target.value)} placeholder="Category (e.g. Food)" className="w-full p-3 border-2 border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg">📅</span>
          <input value={date} onChange={e=>setDate(e.target.value)} type="date" className="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 transition" />
        </div>
        <button className="w-full py-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-bold rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 animate-bounce">
          <span role="img" aria-label="add">➕</span> Add Expense
        </button>
      </form>
    </>
  );
}
