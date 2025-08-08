const express = require('express');
const dotenv = require('dotenv');
const connectDb = require('./DB/connect');
const cookieParser = require('cookie-parser');
const cors = require('cors');

dotenv.config(); // Load environment variables

connectDb(); // Connect to MongoDB

const app = express();
const port = process.env.PORT || 8080;

// Middleware to parse incoming requests
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// Correct CORS configuration
const corsOptions = {
  origin: 'http://localhost:5173', // no trailing slash
  credentials: true,
};

app.use(cors(corsOptions));

// Import routes
const userRoute = require('./routes/user.route');
const emailRoute = require('./routes/email.route');

// Use routes with API version prefix
app.use('/api/v1/user', userRoute);
app.use('/api/v1/email', emailRoute);

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
