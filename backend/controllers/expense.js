const ExpenseSchema = require("../models/ExpenseModel");
const ItemCategorizer = require("../utils/ItemCategorizer");
const categorizer = new ItemCategorizer();
const mongoose = require("mongoose");

exports.addExpense = async (req, res) => {
  const { title, amount, category, description, date } = req.body;

  try {
    if (!title || !category || !description || !date) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    const amountNum = Number(amount);

    if (isNaN(amountNum) || amountNum <= 0) {
      return res
        .status(400)
        .json({ message: "Amount must be a positive number!" });
    }

    const expense = new ExpenseSchema({
      user: req.userInfo.userId, // associate with logged-in user
      title,
      amount: amountNum, // store as number
      category,
      description,
      date,
    });

    await expense.save();
    res.status(200).json({ message: "Expense Added" });
  } catch (error) {
    console.error("Add Expense Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.getExpense = async (req, res) => {
  try {
    const expenses = await ExpenseSchema.find({
      user: req.userInfo.userId,
    }).sort({ createdAt: -1 });
    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

exports.deleteExpense = async (req, res) => {
  const { id } = req.params;
  try {
    await ExpenseSchema.findOneAndDelete({
      _id: id,
      user: req.userInfo.userId,
    });
    res.status(200).json({ message: "Expense Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

exports.categorizeExpenses = async (req, res) => {
  const expenses = req.body;

  try {
    // Validate input
    if (!expenses || !Array.isArray(expenses)) {
      return res.status(400).json({ message: "Expenses array is required!" });
    }

    if (expenses.length === 0) {
      return res
        .status(400)
        .json({ message: "Expenses array cannot be empty!" });
    }

    // Validate each expense input
    for (let i = 0; i < expenses.length; i++) {
      const exp = expenses[i];
      if (!exp.title || typeof exp.title !== "string") {
        return res.status(400).json({
          message: `Expense at index ${i} must have a valid 'title' string`,
        });
      }
      const amount = Number(exp.amount);
      if (isNaN(amount) || amount <= 0) {
        return res.status(400).json({
          message: `Expense at index ${i} must have a valid 'amount' > 0`,
        });
      }
    }

    // Categorize items into ExpenseSchema-compatible objects
    const result = categorizer.categorizeItems(expenses, req.userInfo.userId);

    // Bulk save categorized expenses
    await ExpenseSchema.insertMany(result.datas);

    res.status(200).json({
      message: "Expenses categorized and saved successfully",
      data: result, // includes expenses + summary
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Categorize Expenses Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.getExpenseSummary = async (req, res) => {
  const { month, year } = req.query;
  try {
    const userId = new mongoose.Types.ObjectId(req.userInfo.userId);

    const matchCriteria = { user: userId };
    if (month && year) {
      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 1);
      matchCriteria.date = { $gte: startDate, $lt: endDate };
    } else if (year) {
      const startDate = new Date(year, 0, 1);
      const endDate = new Date(Number(year) + 1, 0, 1);
      matchCriteria.date = { $gte: startDate, $lt: endDate };
    }

    const summary = await ExpenseSchema.aggregate([
      { $match: matchCriteria },
      {
        $group: {
          _id: "$category",
          totalAmount: { $sum: "$amount" },
        },
      },
      {
        $project: {
          _id: 0,
          category: "$_id",
          totalAmount: 1,
        },
      },
    ]);

    res.status(200).json(summary);
  } catch (error) {
    console.error("Get Expense Summary Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
