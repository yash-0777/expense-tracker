import { useEffect, useState, useMemo } from "react";
import { getSummary } from "../api";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Summary({ expenses = [] }) {
  const [summaryData, setSummaryData] = useState([]);

  // Fetch summary from backend
  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const data = await getSummary();
        setSummaryData(data); // [{ _id: "food", total: 500 }]
      } catch (err) {
        console.error("Error fetching summary:", err);
      }
    };
    fetchSummary();
  }, [expenses]);

  // Total spent
  const total = useMemo(
    () => expenses.reduce((acc, e) => acc + Number(e.amount || 0), 0),
    [expenses]
  );

  // Chart data
  const chartData = {
    labels: summaryData.map((item) => item._id),
    datasets: [
      {
        data: summaryData.map((item) => item.total),
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF"],
      },
    ],
  };

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-2">📊 Summary</h2>
      <p className="mb-4 font-semibold">Total Spent: ₹{total.toLocaleString()}</p>
      <Pie data={chartData} />
    </div>
  );
}
