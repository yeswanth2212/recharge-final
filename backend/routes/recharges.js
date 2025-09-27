const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const User = require('../models/User');
const Recharge = require('../models/Recharge');
const WalletTransaction = require('../models/WalletTransaction');
const { sendWhatsAppMessage } = require('../services/whatsappService');

router.post('/request', protect, async (req, res) => {
    const { rechargeType, mobileNumber, amount, operator } = req.body;
    if (amount <= 0) return res.status(400).json({ message: 'Amount must be positive' });
    
    try {
        const user = await User.findById(req.user.id);
        if (user.walletBalance < amount) return res.status(400).json({ message: 'Insufficient wallet balance' });
        user.walletBalance -= amount;
        await user.save();

        const newRecharge = new Recharge({ user: req.user.id, rechargeType, mobileNumber, amount, operator, status: 'pending' });
        await newRecharge.save();
        
        const transaction = new WalletTransaction({ user: req.user.id, type: 'debit', amount: amount, description: `${rechargeType} recharge for ${operator}`, rechargeId: newRecharge._id });
        await transaction.save();

        const message = `New Recharge Request!\n---------------------\nUser: ${user.username}\nType: ${rechargeType}\nNumber/ID: ${mobileNumber}\nOperator: ${operator}\nAmount: ₹${amount}`;
        await sendWhatsAppMessage(message.trim());
        res.status(201).json({ message: 'Recharge request submitted', newBalance: user.walletBalance });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

router.get('/history', protect, async (req, res) => {
    try {
        const recharges = await Recharge.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(recharges);
    } catch (err) { res.status(500).json({ message: 'Server error' }); }
});

router.get('/balance', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        res.json({ walletBalance: user.walletBalance });
    } catch (err) { res.status(500).json({ message: 'Server Error' }); }
});

module.exports = router;