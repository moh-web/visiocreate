// utils/bcrypt.js
// Handles all password hashing and comparison
// Kept separate from models so it can be reused anywhere

const bcrypt = require('bcryptjs');

const SALT_ROUNDS = 12;

// Hash a plain-text password
async function hashPassword(plainPassword) {
  //
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  return bcrypt.hash(plainPassword, salt);
}

// Compare plain-text password against stored hash
async function comparePassword(plainPassword, hashedPassword) {
  return bcrypt.compare(plainPassword, hashedPassword);
}

module.exports = { hashPassword, comparePassword };
