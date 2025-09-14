import React, { useMemo } from "react";
import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";

Chart.register(ArcElement, Tooltip, Legend);

export default function Summary({ summary = [], expenses = [], loading }) {
  const total = useMemo(() => {
    return expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
  }, [expenses]);

  const labels = summary.map(s => s._id);
  const dataValues = summary.map(s => s.total);

  const data = {
    labels,
    datasets: [
      {
        data: dataValues,
        // Colors are picked by chart.js defaults, don't set explicit colors to follow instructions
      }
    ]
  };

  return (
    <>
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-pink-700">
        <span role="img" aria-label="summary">📊</span> Summary
      </h2>
      <p className="mb-4 text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
        Total Spent: <span className="font-extrabold">${total.toFixed(2)}</span>
      </p>
      {summary.length > 0 ? (
        <div className="flex justify-center items-center animate-fade-in" style={{ width: "100%", maxWidth: 400 }}>
          <Pie data={data} />
        </div>
      ) : (
        <p className="text-gray-500">No summary available.</p>
      )}
    </>
  );
}
