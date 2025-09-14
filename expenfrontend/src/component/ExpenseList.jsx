import React from "react";

function formatDate(d) {
  if (!d) return "";
  const dt = new Date(d);
  return dt.toLocaleDateString();
}

export default function ExpenseList({ expenses, onDelete, loading }) {
  if (loading) return <p>Loading...</p>;
  if (!expenses || expenses.length === 0) return <p>No expenses yet.</p>;

  return (
    <>
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-purple-700">
        <span role="img" aria-label="list">📋</span> Expenses
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full table-auto rounded-xl overflow-hidden shadow-lg">
          <thead>
            <tr className="bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 text-left">
              <th className="px-4 py-2">Title</th>
              <th className="px-4 py-2">Amount</th>
              <th className="px-4 py-2">Category</th>
              <th className="px-4 py-2">Date</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map(e => (
              <tr key={e._id} className="border-t hover:bg-purple-50 transition duration-200">
                <td className="px-4 py-2 font-semibold text-blue-700">{e.title}</td>
                <td className="px-4 py-2 text-purple-700">{e.amount.toFixed(2)}</td>
                <td className="px-4 py-2 text-pink-700">{e.category}</td>
                <td className="px-4 py-2 text-gray-600">{formatDate(e.date)}</td>
                <td className="px-4 py-2">
                  <button onClick={() => onDelete(e._id)} className="px-3 py-1 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg shadow hover:scale-110 transition-transform duration-200 animate-pulse">
                    <span role="img" aria-label="delete">🗑️</span> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
