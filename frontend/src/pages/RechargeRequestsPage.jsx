import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { toast } from 'react-toastify';
import BackButton from '../components/BackButton';
const RechargeRequestsPage = () => {
    const [recharges, setRecharges] = useState([]);
    const fetchData = async () => {
        try {
            const res = await api.get('/admin/recharges');
            setRecharges(res.data);
        } catch (error) { toast.error('Could not load recharge requests.'); }
    };
    useEffect(() => { fetchData(); }, []);
    const handleUpdateStatus = async (rechargeId, status) => {
        try {
            await api.put(`/admin/recharges/${rechargeId}`, { status });
            toast.success(`Recharge marked as ${status}.`);
            fetchData();
        } catch (error) { toast.error('Failed to update status.'); }
    };
    return (
        <article>
            <BackButton />
            <h2>Recharge Requests</h2>
            <figure style={{ overflowX: 'auto' }}>
                <table>
                    <thead><tr><th>Date</th><th>User</th><th>Type</th><th>Operator</th><th>Number/ID</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
                    <tbody>
                        {recharges.map(recharge => (<tr key={recharge._id}><td>{new Date(recharge.createdAt).toLocaleString()}</td><td>{recharge.user?.username || 'N/A'}</td><td>{recharge.rechargeType}</td><td>{recharge.operator}</td><td>{recharge.mobileNumber}</td><td>₹{recharge.amount}</td><td><mark>{recharge.status}</mark></td><td>{recharge.status === 'pending' && (<><button onClick={() => handleUpdateStatus(recharge._id, 'success')} className="secondary">Approve</button><button onClick={() => handleUpdateStatus(recharge._id, 'failed')} className="contrast">Reject</button></>)}</td></tr>))}
                    </tbody>
                </table>
            </figure>
        </article>
    );
};
export default RechargeRequestsPage;