const transactionService = require('../services/transaction.service')
const asyncHandler = require('../utils/asyncHandler')


// MOCK USER (for now)
const getUserFromHeader = (req) => {
  return req.headers['x-user-id']
};

const createTransaction = asyncHandler(async (req, res) => {
  const userId = getUserFromHeader(req)

  const transaction = await transactionService.createTransaction(
    req.body,
    userId
  )

  res.status(201).json({
    success: true,
    data: transaction,
  })
})

const getTransactions = asyncHandler(async (req, res) => {
  const userId = getUserFromHeader(req)

  const transactions = await transactionService.getTransactions(
    req.query,
    userId
  );

  res.status(200).json({
    success: true,
    data: transactions,
  })
})

const updateTransaction = asyncHandler(async (req, res) => {
  const userId = getUserFromHeader(req)

  const updated = await transactionService.updateTransaction(
    req.params.id,
    req.body,
    userId
  )

  res.status(200).json({
    success: true,
    data: updated,
  })
})

const deleteTransaction = asyncHandler(async (req, res) => {
  const userId = getUserFromHeader(req);

  const result = await transactionService.deleteTransaction(
    req.params.id,
    userId
  )

  res.status(200).json({
    success: true,
    message: result.message,
  })
})

const getSummary = asyncHandler(async (req, res) => {
  const userId = getUserFromHeader(req)

  const data = await transactionService.getSummary(userId)

  res.status(200).json({
    success: true,
    data,
  })
})

const getCategorySummary = asyncHandler(async (req, res) => {
  const userId = getUserFromHeader(req)

  const data = await transactionService.getCategorySummary(userId)

  res.status(200).json({
    success: true,
    data,
  })
})

const getMonthlyTrends = asyncHandler(async (req, res) => {
  const userId = getUserFromHeader(req);

  const data = await transactionService.getMonthlyTrends(userId)

  res.status(200).json({
    success: true,
    data,
  })
})

module.exports = {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
  getSummary,
  getCategorySummary,
  getMonthlyTrends,
};