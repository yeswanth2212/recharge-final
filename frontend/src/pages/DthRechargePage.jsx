import React, { useState, useContext } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axiosConfig';
import BackButton from '../components/BackButton';
import { AuthContext } from '../context/AuthContext';
const DthRechargePage = () => {
    const [dthNumber, setDthNumber] = useState('');
    const [dthAmount, setDthAmount] = useState('');
    const [dthOperator, setDthOperator] = useState('Tata Play');
    const { updateBalance } = useContext(AuthContext);
    const dthOperators = ['Tata Play', 'Airtel Digital TV', 'Dish TV', 'Sun Direct'];
    const handleRecharge = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/recharges/request', { rechargeType: 'DTH', mobileNumber: dthNumber, amount: dthAmount, operator: dthOperator });
            toast.success(res.data.message);
            updateBalance(res.data.newBalance);
            setDthNumber(''); setDthAmount('');
        } catch (err) { toast.error(err.response?.data?.message || 'Recharge failed'); }
    };
    return (
        <article>
            <BackButton />
            <hgroup><h2>DTH Recharge</h2><h3>Enter details to pay your DTH bill.</h3></hgroup>
            <form onSubmit={handleRecharge}>
                <input type="text" value={dthNumber} onChange={e => setDthNumber(e.target.value)} placeholder="Subscriber ID" required />
                <select value={dthOperator} onChange={e => setDthOperator(e.target.value)} required>
                    {dthOperators.map(op => <option key={op} value={op}>{op}</option>)}
                </select>
                <input type="number" value={dthAmount} onChange={e => setDthAmount(e.target.value)} placeholder="Amount" required />
                <button type="submit">Pay Bill</button>
            </form>
        </article>
    );
};
export default DthRechargePage;