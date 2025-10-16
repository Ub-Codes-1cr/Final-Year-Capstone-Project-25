require('dotenv').config();
const express = require('express');
const compression = require('compression');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path');
const connect = require('./configs/db');
const { errorHandler } = require('./utils/errorHandler');
const PORT = process.env.PORT || 8080;

// Import routes directly
const authRoute = require('./routes/auth.route');
const userRoute = require('./routes/user.route');
const gigRoute = require('./routes/gig.route');
const orderRoute = require('./routes/order.route');
const messageRoute = require('./routes/message.route');
const conversationRoute = require('./routes/conversation.route');
const paymentRoute = require('./routes/payments.route');
const reviewRoute = require('./routes/review.route');

// App
const app = express();

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(compression());
app.use(cors({
    origin: process.env.NODE_ENV === 'production' 
        ? process.env.PROD_CORS_ORIGIN 
        : process.env.DEV_CORS_ORIGIN,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Cookie'],
    exposedHeaders: ['set-cookie']
}));

// Add cookie settings
app.use((req, res, next) => {
    res.cookie('accessToken', req.cookies.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });
    next();
});

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes
app.use('/api/auth', authRoute);
app.use('/api/users', userRoute);
app.use('/api/gigs', gigRoute);
app.use('/api/orders', orderRoute);
app.use('/api/messages', messageRoute);
app.use('/api/conversations', conversationRoute);
app.use('/api/payments', paymentRoute);
app.use('/api/reviews', reviewRoute);

// Basic routes
app.get('/', (request, response) => {
    response.send('Hello, Topper!');
});

app.get('/ip', (request, response) => {
    const list = request.headers['x-forwarded-for'] || request.socket.remoteAddress;
    const ips = list.split(',');
    return response.send({ ip: ips[0] });
});

// Error handling middleware
app.use(errorHandler);

// Catch-all route for unmatched paths
app.use((req, res) => {
    res.status(404).json({
        error: true,
        message: `Cannot ${req.method} ${req.url}`
    });
});

const startServer = async () => {
    try {
        // Connect to MongoDB first
        await connect();
        
        // Start server only after successful database connection
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
            console.log(`Environment: ${process.env.NODE_ENV}`);
            console.log(`Database: ${process.env.MONGODB_URI}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
};

// Start the server
startServer();
