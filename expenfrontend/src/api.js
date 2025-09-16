import axios from "axios";
const API_URL ="http://localhost:3000/api";

export const fetchExpenses = (params = {}) =>
  axios.get($,{BASE_URL}/expenses, { params }).then(r => r.data);

export const addExpense = (expense) =>
  axios.post($,{BASE_URL}/expenses, expense).then(r => r.data);

export const deleteExpense = (id) =>
  axios.delete($,{BASE_URL}/expenses/$,{id}).then(r => r.data);

export const getSummary = () =>
  axios.get($,{BASE_URL}/expenses/summary/by-category).then(r => r.data);