import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// GET all expenses
export const fetchExpenses = (params = {}) =>
  axios.get(`${API_URL}/api/expenses`, { params }).then(r => r.data);

// POST add new expense
export const addExpense = (expense) =>
  axios.post(`${API_URL}/api/expenses`, expense).then(r => r.data);

// DELETE expense by id
export const deleteExpense = (id) =>
  axios.delete(`${API_URL}/api/expenses/${id}`).then((r) => r.data);

// GET summary by category
export const getSummary = () =>
  axios.get(`${API_URL}/api/expenses/summary/by-category`).then(r => r.data);
