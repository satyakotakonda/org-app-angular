const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const Role = require('../models/role.model');
const bcrypt = require('bcryptjs');

// Register a new user
exports.register = async (req, res) => {
  const { name, email, password, roleId } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already in use' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword, roleId });
    await user.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Logout user (invalidate refresh token - for demo, just respond OK)
exports.logout = async (req, res) => {
  // In a real app, you would blacklist the refresh token here
  res.json({ message: 'Logged out successfully' });
};

// Issue a new access token using a valid refresh token
exports.refreshToken = async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    return res.status(400).json({ error: 'No refresh token provided' });
  }
  try {
    const payload = jwt.verify(refreshToken, process.env.JWT_SECRET);
    // Optionally check if user still exists/is active
    const user = await User.findById(payload.id);
    if (!user || !user.isActive) {
      return res.status(403).json({ error: 'User not found or inactive' });
    }
    const newAccessToken = jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '15m' });
    res.json({ accessToken: newAccessToken });
  } catch (error) {
    res.status(403).json({ error: 'Invalid refresh token' });
  }
};

// Login user
exports.login = async (req, res) => {
  debugger;
  const { email, password } = req.body;
  try {
    // Populate roleId to get role name
    const user = await User.findOne({ email }).populate('roleId');
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    if (!user.isActive) {
      return res.status(403).json({ error: 'User is inactive' });
    }
    // Use role name for JWT and response
    const roleName = user.roleId && user.roleId.name ? user.roleId.name : undefined;
    const payload = { id: user._id, email: user.email, role: roleName };
    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '15m' });
    const refreshToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ accessToken, refreshToken, user: { id: user._id, email: user.email, role: roleName } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
