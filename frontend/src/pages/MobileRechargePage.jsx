import React, { useState, useContext } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axiosConfig';
import BackButton from '../components/BackButton';
import { AuthContext } from '../context/AuthContext';
const MobileRechargePage = () => {
    const [mobileNumber, setMobileNumber] = useState('');
    const [mobileAmount, setMobileAmount] = useState('');
    const [mobileOperator, setMobileOperator] = useState('Jio');
    const { updateBalance } = useContext(AuthContext);
    const mobileOperators = ['Jio', 'Airtel', 'Vi', 'BSNL'];
    const handleRecharge = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/recharges/request', { rechargeType: 'Mobile', mobileNumber, amount: mobileAmount, operator: mobileOperator });
            toast.success(res.data.message);
            updateBalance(res.data.newBalance);
            setMobileNumber(''); setMobileAmount('');
        } catch (err) { toast.error(err.response?.data?.message || 'Recharge failed'); }
    };
    return (
        <article>
            <BackButton />
            <hgroup><h2>Mobile Recharge</h2><h3>Enter details to recharge your mobile.</h3></hgroup>
            <form onSubmit={handleRecharge}>
                <input type="tel" value={mobileNumber} onChange={e => setMobileNumber(e.target.value)} placeholder="Mobile Number" required />
                <select value={mobileOperator} onChange={e => setMobileOperator(e.target.value)} required>
                    {mobileOperators.map(op => <option key={op} value={op}>{op}</option>)}
                </select>
                <input type="number" value={mobileAmount} onChange={e => setMobileAmount(e.target.value)} placeholder="Amount" required />
                <button type="submit">Recharge Now</button>
            </form>
        </article>
    );
};
export default MobileRechargePage;