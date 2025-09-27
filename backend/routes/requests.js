const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const User = require('../models/User');
const AddMoneyRequest = require('../models/AddMoneyRequest');
const { sendWhatsAppMessage } = require('../services/whatsappService');

router.post('/add-money', protect, async (req, res) => {
    const { amount, transactionId } = req.body;
    try {
        const user = await User.findById(req.user.id);
        const newRequest = new AddMoneyRequest({
            user: req.user.id,
            amount,
            transactionId,
        });
        await newRequest.save();

        const message = `
New Add Money Request!
---------------------
User: ${user.username}
Amount: ₹${amount}
UPI Ref Number: ${transactionId}
        `;
        await sendWhatsAppMessage(message.trim());

        res.status(201).json({ message: 'Your request has been submitted successfully.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error while submitting request.' });
    }
});

module.exports = router;