import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axiosConfig';
import { toast } from 'react-toastify';
import BackButton from '../components/BackButton';
const UserHistoryPage = () => {
    const [history, setHistory] = useState([]);
    const [user, setUser] = useState(null);
    const { userId } = useParams();
    useEffect(() => {
        const fetchHistory = async () => {
            if (!userId) return;
            try {
                const userRes = await api.get('/admin/users');
                setUser(userRes.data.find(u => u._id === userId));
                const historyRes = await api.get(`/admin/users/${userId}/history`);
                setHistory(historyRes.data);
            } catch (error) { toast.error('Could not load user history.'); }
        };
        fetchHistory();
    }, [userId]);
    return (
        <article>
            <BackButton />
            <h2>Transaction History for: {user ? user.username : '...'}</h2>
            <figure style={{ overflowX: 'auto' }}>
                <table>
                    <thead><tr><th>Date</th><th>Type</th><th>Operator</th><th>Number/ID</th><th>Amount</th><th>Status</th></tr></thead>
                    <tbody>
                        {history.length > 0 ? history.map(item => (<tr key={item._id}><td>{new Date(item.createdAt).toLocaleString()}</td><td>{item.rechargeType}</td><td>{item.operator}</td><td>{item.mobileNumber}</td><td>₹{item.amount}</td><td>{item.status}</td></tr>)) : (<tr><td colSpan="6" style={{textAlign: 'center'}}>No transactions found for this user.</td></tr>)}
                    </tbody>
                </table>
            </figure>
        </article>
    );
};
export default UserHistoryPage;