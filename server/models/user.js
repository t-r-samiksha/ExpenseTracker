// const mongoose = require('mongoose');

// const GoalSchema = new mongoose.Schema({
//   title: String,
//   saved: Number,
//   goal: Number
// });

// const ExpenseEntrySchema = new mongoose.Schema({
//   name: String,
//   category: String,
//   account: String,
//   amount: String // Keeping as string since you store it like "-$850.00"
// });

// const BudgetItemSchema = new mongoose.Schema({
//   title: String,
//   expense: Number,
//   budget: Number
// });

// const IncomeItemSchema = new mongoose.Schema({
//   source: String,
//   amount: Number,
//   type: String
// });

// const UserSchema = new mongoose.Schema({
//   name: String,
//   gender: String,
//   occupation: String,
//   email: String,
//   "mobile no": String,
//   goals: [GoalSchema],
//   expenses: {
//     type: Map,
//     of: [ExpenseEntrySchema] // Date as key, array of expenses
//   },
//   budget: [BudgetItemSchema],
//   income: [IncomeItemSchema]
// });

// // module.exports = mongoose.model('User', UserSchema);
// module.exports = mongoose.model('User', UserSchema, 'user')

const mongoose = require('mongoose');

// Goal
const GoalSchema = new mongoose.Schema({
  title: String,
  saved: Number,
  goal: Number
});

// Expense Entry (amount should be a Number)
const ExpenseEntrySchema = new mongoose.Schema({
  name: String,
  category: String,
  account: String,
  amount: Number // ✅ FIXED: should be a Number
});

// Budget Item
const BudgetItemSchema = new mongoose.Schema({
  title: String,
  // expense: Number,
  budget: Number
});

// Income Item
const IncomeItemSchema = new mongoose.Schema({
  source: String,
  amount: Number,
  type: String
});

// User Schema
const UserSchema = new mongoose.Schema({
  name: String,
  gender: String,
  occupation: String,
  email: String,
  mobile: String, // ✅ FIXED: Renamed from "mobile no"
  password: String,
  goals: [GoalSchema],
  expenses: {
    type: Map,
    of: [ExpenseEntrySchema],
    default: {}
  },
  budget: [BudgetItemSchema],
  income: [IncomeItemSchema]
});

// Export the model
module.exports = mongoose.model('User', UserSchema, 'user');
