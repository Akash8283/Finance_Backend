const express = require('express')
const router = express.Router()

const transactionController = require('../controllers/transaction.controller')
const allowRoles = require('../middlewares/role.middleware')


// CREATE → only admin
router.post('/', allowRoles('admin'), transactionController.createTransaction)

// READ → all roles
router.get('/', allowRoles('admin', 'analyst', 'viewer'), transactionController.getTransactions)

// UPDATE → admin only
router.put('/:id', allowRoles('admin'), transactionController.updateTransaction)

// DELETE → admin only
router.delete('/:id', allowRoles('admin'), transactionController.deleteTransaction)


// SUMMARY APIs
router.get('/summary', allowRoles('admin', 'analyst'), transactionController.getSummary)

router.get('/summary/category', allowRoles('admin', 'analyst'), transactionController.getCategorySummary)

router.get('/summary/trends', allowRoles('admin', 'analyst'), transactionController.getMonthlyTrends)


module.exports = router