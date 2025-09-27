import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { toast } from 'react-toastify';
import BackButton from '../components/BackButton';
const OrderHistoryPage = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get('/recharges/history');
                setHistory(res.data);
            } catch (error) { toast.error('Could not load order history.'); } 
            finally { setLoading(false); }
        };
        fetchHistory();
    }, []);
    return (
        <article>
            <BackButton />
            <h2>Order History</h2>
            <figure style={{ overflowX: 'auto' }}>
                <table>
                    <thead><tr><th>Date</th><th>Type</th><th>Operator</th><th>Number/ID</th><th>Amount</th><th>Status</th></tr></thead>
                    <tbody>
                        {loading ? (<tr><td colSpan="6" style={{textAlign: 'center'}}>Loading...</td></tr>) : 
                         history.length > 0 ? history.map(item => (<tr key={item._id}><td>{new Date(item.createdAt).toLocaleString()}</td><td>{item.rechargeType}</td><td>{item.operator}</td><td>{item.mobileNumber}</td><td>₹{item.amount}</td><td>{item.status}</td></tr>)) : 
                         (<tr><td colSpan="6" style={{textAlign: 'center'}}>No orders found.</td></tr>)}
                    </tbody>
                </table>
            </figure>
        </article>
    );
};
export default OrderHistoryPage;