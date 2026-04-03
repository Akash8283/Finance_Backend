const mongoose = require('mongoose')
const transactions = require('../models/transaction.model')

const createTransaction = async (data, userId) => {
  const { amount, type, category, date } = data

  if (typeof amount !== 'number' || amount <= 0) {
    throw new Error("Invalid amount")
  }
  
  const validType = type?.toLowerCase().trim()
  if (!['income', 'expense'].includes(validType)) {
    throw new Error("Invalid type")
  }

  if (!category) {
    throw new Error("Category is required")
  }

  const transaction = await transactions.create({
    amount,
    type,
    category,
    date,
    createdBy: userId,
  })

  return transaction;
}

const getTransactions = async (filters, userId) => {
  const { type, category, startDate, endDate } = filters

  let query = {
    createdBy: userId,
  }

  if (type) {
    query.type = type.toLowerCase().trim()
  }

  if (category) {
    query.category = category
  }

  if (startDate || endDate) {
    query.date = {}

    if (startDate) query.date.$gte = new Date(startDate)
    if (endDate) query.date.$lte = new Date(endDate)
  }

  return await transactions
    .find(query)
    .populate('createdBy', 'name email')
    .sort({ date: -1 })
}

const updateTransaction = async (id, data, userId) => {
  const transaction = await transactions.findOne({
    _id: id,
    createdBy: userId,
  });

  if (!transaction) {
    throw new Error("Transaction not found or unauthorized");
  }

  Object.assign(transaction, data);
  await transaction.save();

  return transaction;
};

const deleteTransaction = async (id, userId) => {
  const deleted = await transactions.findOneAndDelete({
    _id: id,
    createdBy: userId,
  });

  if (!deleted) {
    throw new Error("Transaction not found or unauthorized");
  }

  return { message: "Deleted successfully" };
};

const getSummary = async (userId) => {
  return await transactions.aggregate([
    {
      $match: { createdBy: new mongoose.Types.ObjectId(userId) }
    },
    {
      $group: {
        _id: "$type",
        total: { $sum: "$amount" }
      }
    }
  ]);
};

const getCategorySummary = async (userId) => {
  return await transactions.aggregate([
    {
      $match: { createdBy: new mongoose.Types.ObjectId(userId)}
    },
    {
      $group: {
        _id: "$category",
        total: { $sum: "$amount" },
      },
    },
  ])
}

const getMonthlyTrends = async () => {
  return await transactions.aggregate([
    {
      $group: {
        _id: { $month: "$date" },
        total: { $sum: "$amount" },
      },
    },
    { $sort: { "_id": 1 } },
  ])
}

module.exports = {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
  getSummary,
  getCategorySummary,
  getMonthlyTrends,
};