const IncomeSchema = require("../models/IncomeModel");
const ItemCategorizer = require("../utils/ItemCategorizer");
const categorizer = new ItemCategorizer();
const mongoose = require("mongoose");

exports.addIncome = async (req, res) => {
  const { title, amount, category, description, date } = req.body;

  try {
    if (!title || !category || !description || !date) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    // Convert amount to number
    const amountNum = Number(amount);

    if (isNaN(amountNum) || amountNum <= 0) {
      return res
        .status(400)
        .json({ message: "Amount must be a positive number!" });
    }

    const income = new IncomeSchema({
      user: req.userInfo.userId, // associate with logged-in user
      title,
      amount: amountNum, // save as number
      category,
      description,
      date,
    });

    await income.save();
    res.status(200).json({ message: "Income Added" });
  } catch (error) {
    console.error("Add Income Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.getIncomes = async (req, res) => {
  try {
    const incomes = await IncomeSchema.find({ user: req.userInfo.userId }).sort(
      { createdAt: -1 }
    );
    res.status(200).json(incomes);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

exports.deleteIncome = async (req, res) => {
  const { id } = req.params;
  try {
    await IncomeSchema.findOneAndDelete({ _id: id, user: req.userInfo.userId });
    res.status(200).json({ message: "Income Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

exports.categorizeIncomes = async (req, res) => {
  const incomes = req.body;

  try {
    // Validate input
    if (!incomes || !Array.isArray(incomes)) {
      return res.status(400).json({ message: "Incomes array is required!" });
    }

    if (incomes.length === 0) {
      return res
        .status(400)
        .json({ message: "Incomes array cannot be empty!" });
    }

    // Validate each expense input
    for (let i = 0; i < incomes.length; i++) {
      const exp = incomes[i];
      if (!exp.title || typeof exp.title !== "string") {
        return res.status(400).json({
          message: `Income at index ${i} must have a valid 'title' string`,
        });
      }
      const amount = Number(exp.amount);
      if (isNaN(amount) || amount <= 0) {
        return res.status(400).json({
          message: `Income at index ${i} must have a valid 'amount' > 0`,
        });
      }
    }

    // Categorize items into IncomeSchema-compatible objects
    const result = categorizer.categorizeItems(incomes, req.userInfo.userId);

    // Bulk save categorized incomes
    await IncomeSchema.insertMany(result.datas);

    res.status(200).json({
      message: "Incomes categorized and saved successfully",
      data: result, // includes incomes + summary
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Categorize Incomes Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.getIncomeSummary = async (req, res) => {
  const { month, year } = req.query;
  try {
    const userId = new mongoose.Types.ObjectId(req.userInfo.userId);

    const matchCriteria = { user: userId };
    if (month && year) {
      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 1);
      matchCriteria.date = { $gte: startDate, $lt: endDate };
    }

    const summary = await IncomeSchema.aggregate([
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
    console.error("Get Income Summary Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
