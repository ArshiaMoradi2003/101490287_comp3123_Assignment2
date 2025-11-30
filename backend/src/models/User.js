const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, trim: true, unique: true },
    email:    { type: String, required: true, trim: true, lowercase: true, unique: true },
    password: { type: String, required: true }, // store hashed
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now }
});

userSchema.pre('save', function(next){
    this.updated_at = new Date();
    next();
});

module.exports = mongoose.model('User', userSchema);
