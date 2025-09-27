const mongoose = require('mongoose');
const WalletTransactionSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['credit', 'debit'], required: true },
    amount: { type: Number, required: true },
    description: { type: String, required: true },
    rechargeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Recharge' } 
}, { timestamps: true });
module.exports = mongoose.model('WalletTransaction', WalletTransactionSchema);