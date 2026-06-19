const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userroutes');
const logger = require('./middleware/logger');

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(express.json());
app.use(logger);

// Routes
app.use('/api/users', userRoutes);

// Test Route
app.get('/', (req, res) => {
res.send('API Running...');
});

// Server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));s