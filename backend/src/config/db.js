const mongoose = require('mongoose');

module.exports = async function connectDB(uri) {
    try {
        await mongoose.connect(uri); // DB name comes from the URI path
        console.log('✅ MongoDB (Atlas) connected:', mongoose.connection.name);
    } catch (err) {
        console.error('❌ MongoDB connection error:', err.message);
        process.exit(1);
    }
    console.log('MONGO_URI =', process.env.MONGO_URI);
};
