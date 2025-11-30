require('dotenv').config();
console.log('🔥 MONGO_URI at runtime =', process.env.MONGO_URI);
const express = require('express');
const cors = require('cors');
const path = require('path');

const connectDB = require('./src/config/db');
const userRoutes = require('./src/routes/auth.routes');
const empRoutes  = require('./src/routes/employee.routes');

const app = express();                // ✅ create app FIRST

// middlewares
app.use(cors());
app.use(express.json());

// serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));  // ✅ now it's legal

// Simple health check
app.get('/', (req, res) => {
    res.json({ message: 'COMP3123 Assignment API running' });
});

// prefix routes, e.g. /api
app.use('/api', userRoutes);
app.use('/api', empRoutes);

(async () => {
    try {
        if (!process.env.MONGO_URI) {
            console.error('Missing MONGO_URI in .env');
            process.exit(1);
        }
        await connectDB(process.env.MONGO_URI);
        const port = process.env.PORT || 8081;
        app.listen(port, () => console.log(`API running on http://localhost:${port}`));
    } catch (e) {
        console.error('DB connection failed', e);
        process.exit(1);
    }
})();
