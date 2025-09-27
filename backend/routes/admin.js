const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const User = require('../models/User');
const Recharge = require('../models/Recharge');
const WalletTransaction = require('../models/WalletTransaction');
const AddMoneyRequest = require('../models/AddMoneyRequest');

router.use(protect, admin);

// --- ROUTES FOR "ADD MONEY" REQUESTS ---
router.get('/money-requests', async (req, res) => {
    try {
        const requests = await AddMoneyRequest.find({ status: 'pending' }).populate('user', 'username email');
        res.json(requests);
    } catch (err) { res.status(500).json({ message: 'Server error' }); }
});

router.put('/money-requests/:requestId', async (req, res) => {
    const { status } = req.body;
    try {
        const request = await AddMoneyRequest.findById(req.params.requestId);
        if (!request || request.status !== 'pending') {
            return res.status(400).json({ message: 'Request not found or already processed.' });
        }
        request.status = status;
        await request.save();

        if (status === 'approved') {
            const user = await User.findById(request.user);
            user.walletBalance += request.amount;
            await user.save();
            
            const transaction = new WalletTransaction({
                user: request.user, type: 'credit', amount: request.amount,
                description: `Money added via UPI request (ID: ${request.transactionId})`
            });
            await transaction.save();
        }
        res.json({ message: `Request has been ${status}.` });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// --- ROUTE FOR RECHARGE APPROVAL (WITH USER CASHBACK LOGIC) ---
router.put('/recharges/:id', async (req, res) => {
    const { status } = req.body;
    try {
        const recharge = await Recharge.findById(req.params.id).populate('user');
        if (!recharge || recharge.status !== 'pending') {
            return res.status(400).json({ message: 'Recharge not found or already processed.' });
        }
        
        const user = recharge.user;

        if (status === 'success') {
            // Calculate cashback: 1% for Jio, 2% for others
            const commissionRate = recharge.operator.toLowerCase() === 'jio' ? 0.01 : 0.02;
            const cashbackAmount = recharge.amount * commissionRate;
            
            user.walletBalance += cashbackAmount; // Add cashback to user's wallet
            await user.save();

            // Log the cashback as a credit transaction
            const transaction = new WalletTransaction({
                user: user._id,
                type: 'credit',
                amount: cashbackAmount,
                description: `Cashback for ${recharge.operator} recharge`
            });
            await transaction.save();
        } else if (status === 'failed') {
            // Refund the user if the recharge fails
            user.walletBalance += recharge.amount;
            await user.save();
        }
        
        recharge.status = status;
        await recharge.save();
        res.json(recharge);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// --- OTHER ADMIN ROUTES ---
router.get('/stats/today', async (req, res) => {
    try {
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);
        const stats = await Recharge.aggregate([
            { $match: { createdAt: { $gte: startOfDay, $lt: endOfDay } } },
            { $group: { _id: null, count: { $sum: 1 }, totalAmount: { $sum: "$amount" } } }
        ]);
        if (stats.length > 0) res.json({ todayRechargeCount: stats[0].count, todayRechargeAmount: stats[0].totalAmount });
        else res.json({ todayRechargeCount: 0, todayRechargeAmount: 0 });
    } catch (err) { res.status(500).json({ message: 'Server error' }); }
});
router.get('/users/:userId/history', async (req, res) => {
    try {
        const userHistory = await Recharge.find({ user: req.params.userId }).sort({ createdAt: -1 });
        res.json(userHistory);
    } catch (err) { res.status(500).json({ message: 'Server error' }); }
});
router.get('/recharges', async (req, res) => {
    try {
        const recharges = await Recharge.find().populate('user', 'username').sort({ createdAt: -1 });
        res.json(recharges);
    } catch (err) { res.status(500).json({ message: 'Server error' }); }
});
router.get('/users', async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (err) { res.status(500).json({ message: 'Server error' }); }
});
router.post('/add-balance', async (req, res) => {
    const { userId, amount } = req.body;
    try {
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });
        
        user.walletBalance += Number(amount);
        await user.save();
        const transaction = new WalletTransaction({ user: userId, type: 'credit', amount: Number(amount), description: 'Balance added by admin' });
        await transaction.save();
        res.json({ message: 'Balance added successfully', user });
    } catch (err) { res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;