require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
// const connectDB = require('./config/db'); // Will implement next

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'CodeRed API is running' });
});

// app.use('/api/users', require('./routes/userRoutes')); // Placeholder

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
