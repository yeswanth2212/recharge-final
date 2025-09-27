import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { toast } from 'react-toastify';
import BackButton from '../components/BackButton';
const AddBalancePage = () => {
    const [users, setUsers] = useState([]);
    const [selectedUserId, setSelectedUserId] = useState('');
    const [amountToAdd, setAmountToAdd] = useState('');
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await api.get('/admin/users');
                setUsers(res.data);
                if (res.data.length > 0) setSelectedUserId(res.data[0]._id);
            } catch (error) { toast.error('Could not load users.'); }
        };
        fetchUsers();
    }, []);
    const handleAddBalance = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/add-balance', { userId: selectedUserId, amount: parseFloat(amountToAdd) });
            toast.success(`₹${amountToAdd} added to user's wallet.`);
            setAmountToAdd('');
        } catch (error) { toast.error('Failed to add balance.'); }
    };
    return (
        <article>
            <BackButton />
            <hgroup><h2>Add Balance to Wallet</h2><h3>Select a user and enter the amount.</h3></hgroup>
            <form onSubmit={handleAddBalance}>
                <label>Select User</label>
                <select value={selectedUserId} onChange={e => setSelectedUserId(e.target.value)}>{users.map(user => <option key={user._id} value={user._id}>{user.username} ({user.email})</option>)}</select>
                <label>Amount</label>
                <input type="number" value={amountToAdd} onChange={e => setAmountToAdd(e.target.value)} placeholder="Amount to add" required />
                <button type="submit">Add Balance</button>
            </form>
        </article>
    );
};
export default AddBalancePage;