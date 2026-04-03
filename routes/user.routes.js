const express = require('express')
const router = express.Router()

const userController = require('../controllers/user.controller')
const allowRoles = require('../middlewares/role.middleware')

// Only admin can create users
router.post('/', allowRoles('admin'), userController.createUser)

// Admin + Analyst can view users
router.get('/', allowRoles('admin', 'analyst'), userController.getUsers)

module.exports = router