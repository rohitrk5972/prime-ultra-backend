
const jwt = require('jsonwebtoken');

exports.generateAccessToken = (user) =>
  jwt.sign({ userId: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '15m' });

exports.generateRefreshToken = (user) =>
  jwt.sign({ userId: user.id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' });
