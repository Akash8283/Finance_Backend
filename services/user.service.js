const users = require('../models/user.model')

const createUser = async (data) => {
  const { name, email, role } = data

  // basic validation
  if (!name || !email) {
    throw new Error("Name and email are required")
  }

  const existingUser = await users.findOne({ email });
  if (existingUser) {
    throw new Error("User already exists")
  }

  const user = await users.create({
    name,
    email,
    role,
  });

  return user;
};

const getUsers = async () => {
  return await users.find()
};

module.exports = {
  createUser,
  getUsers,
}