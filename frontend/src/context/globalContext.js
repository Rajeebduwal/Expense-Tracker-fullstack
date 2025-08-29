import React, { useContext, useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "http://localhost:5000/api/v1/";

const GlobalContext = React.createContext();

export const GlobalProvider = ({ children }) => {
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [expensesSummary, setExpensesSummary] = useState([]);
  const [incomesSummary, setIncomesSummary] = useState([]);
  const [error, setError] = useState(null);

  const [token, setToken] = useState(localStorage.getItem("token") || null);

  // Whenever token changes, sync it to localStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  // Add income
  const addIncome = async (income) => {
    try {
      await axios.post(`${BASE_URL}transactions/add-income`, income, {
        headers: { Authorization: `Bearer ${token}` },
      });
      getIncomes();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const getIncomes = async () => {
    try {
      const response = await axios.get(`${BASE_URL}transactions/get-incomes`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setIncomes(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const deleteIncome = async (id) => {
    try {
      await axios.delete(`${BASE_URL}transactions/delete-income/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      getIncomes();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  // Add expense
  const addExpense = async (expense) => {
    try {
      await axios.post(`${BASE_URL}transactions/add-expense`, expense, {
        headers: { Authorization: `Bearer ${token}` },
      });
      getExpenses();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const getExpenses = async () => {
    try {
      const response = await axios.get(`${BASE_URL}transactions/get-expenses`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setExpenses(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const deleteExpense = async (id) => {
    try {
      await axios.delete(`${BASE_URL}transactions/delete-expense/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      getExpenses();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const addBulkExpense = async (expenses) => {
    try {
      await axios.post(
        `${BASE_URL}transactions/categorize-expenses`,
        expenses,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      getExpenses();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const addBulkIncome = async (expenses) => {
    try {
      await axios.post(`${BASE_URL}transactions/categorize-incomes`, expenses, {
        headers: { Authorization: `Bearer ${token}` },
      });
      getIncomes();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const totalIncome = () => incomes.reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpenses = () =>
    expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const totalBalance = () => totalIncome() - totalExpenses();

  const transactionHistory = () => {
    const history = [...incomes, ...expenses];
    history.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return history.slice(0, 3);
  };

  const getExpensesSummary = async (params) => {
    try {
      const response = await axios.get(
        `${BASE_URL}transactions/get-expenses-summary`,
        {
          headers: { Authorization: `Bearer ${token}` },
          params,
        }
      );
      setExpensesSummary(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const getIncomesSummary = async (params) => {
    try {
      const response = await axios.get(
        `${BASE_URL}transactions/get-incomes-summary`,
        {
          headers: { Authorization: `Bearer ${token}` },
          params,
        }
      );
      setIncomesSummary(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <GlobalContext.Provider
      value={{
        token,
        setToken,
        addIncome,
        getIncomes,
        incomes,
        deleteIncome,
        addBulkIncome,
        addExpense,
        getExpenses,
        expenses,
        deleteExpense,
        addBulkExpense,
        totalIncome,
        totalExpenses,
        totalBalance,
        transactionHistory,
        error,
        setError,
        getExpensesSummary,
        expensesSummary,
        getIncomesSummary,
        incomesSummary,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => useContext(GlobalContext);
