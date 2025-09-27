const express = require('express');
const router = express.Router();
const Setting = require('../models/Setting');

router.get('/upi-id', async (req, res) => {
    try {
        const upiSetting = await Setting.findOne({ key: 'upiId' });
        if (!upiSetting) return res.json({ upiId: 'UPI ID not set by admin' });
        res.json({ upiId: upiSetting.value });
    } catch (err) {
        console.error("Error fetching UPI ID:", err);
        res.status(500).json({ message: 'Server Error' });
    }
});
module.exports = router;