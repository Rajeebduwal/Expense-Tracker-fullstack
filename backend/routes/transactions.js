const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const {
  addExpense,
  getExpense,
  deleteExpense,
  categorizeExpenses,
  getExpenseSummary,
} = require("../controllers/expense");

const {
  addIncome,
  getIncomes,
  deleteIncome,
  categorizeIncomes,
  getIncomeSummary,
} = require("../controllers/income");

// ----------------- INCOME ROUTES -----------------
router.post("/add-income", authMiddleware, addIncome);
router.get("/get-incomes", authMiddleware, getIncomes);
router.delete("/delete-income/:id", authMiddleware, deleteIncome);
router.post("/categorize-incomes", authMiddleware, categorizeIncomes);
router.get("/get-incomes-summary", authMiddleware, getIncomeSummary);

// ----------------- EXPENSE ROUTES -----------------
router.post("/add-expense", authMiddleware, addExpense);
router.post("/categorize-expenses", authMiddleware, categorizeExpenses);
router.get("/get-expenses", authMiddleware, getExpense);
router.delete("/delete-expense/:id", authMiddleware, deleteExpense);
router.get("/get-expenses-summary", authMiddleware, getExpenseSummary);

module.exports = router;
