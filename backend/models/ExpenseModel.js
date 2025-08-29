const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // link to user
    title: { type: String, required: true, trim: true, maxLength: 500000 },
    amount: { type: Number, required: true, maxLength: 2000000, trim: true },
    type: { type: String, default: "expense" },
    date: { type: Date, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    description: { type: String, required: true, maxLength: 200000000, trim: true },
}, { timestamps: true });

module.exports = mongoose.model('Expense', ExpenseSchema);
