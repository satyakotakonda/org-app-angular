const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
require('dotenv').config();

if (!process.env.JWT_SECRET) {
	throw new Error('JWT_SECRET not set in environment variables');
}

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/meanstack';
mongoose.connect(MONGODB_URI)
	.then(() => console.log('✅ MongoDB Connected Successfully'))
	.catch(err => console.error('❌ MongoDB Connection Error:', err));

// Routes

const userRoutes = require('./routes/user.routes');
const authRoutes = require('./routes/auth.routes');
const teamRoutes = require('./routes/team.routes');
app.use('/api/users', userRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api', authRoutes);

// Root route
app.get('/', (req, res) => {
	res.json({ 
		message: 'Welcome to MEAN Stack Application',
		endpoints: {
			users: '/api/users'
		}
	});
});

// Error handling middleware
app.use((err, req, res, next) => {
	console.error(err.stack);
	res.status(500).json({ error: 'Something went wrong!' });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
	console.log(`🚀 Server is running on port ${PORT}`);
	console.log(`📡 API available at http://localhost:${PORT}`);
});
