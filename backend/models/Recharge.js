const mongoose = require('mongoose');
const RechargeSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    rechargeType: { type: String, required: true, enum: ['Mobile', 'DTH'] },
    mobileNumber: { type: String, required: true },
    amount: { type: Number, required: true },
    operator: { type: String, required: true },
    status: { type: String, enum: ['pending', 'success', 'failed'], default: 'pending' },
}, { timestamps: true });
module.exports = mongoose.model('Recharge', RechargeSchema);
