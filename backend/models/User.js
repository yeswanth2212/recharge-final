const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true },
    walletBalance: { type: Number, default: 0 },
    isAdmin: { type: Boolean, default: false },
    totalEarnings: { type: Number, default: 0 }
}, { timestamps: true });
module.exports = mongoose.model('User', UserSchema);