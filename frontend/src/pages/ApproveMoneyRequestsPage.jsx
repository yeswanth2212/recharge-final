import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { toast } from 'react-toastify';
import BackButton from '../components/BackButton';

const ApproveMoneyRequestsPage = () => {
    const [requests, setRequests] = useState([]);

    const fetchData = async () => {
        try {
            const res = await api.get('/admin/money-requests');
            setRequests(res.data);
        } catch (error) {
            toast.error('Could not load money requests.');
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleUpdateRequest = async (requestId, status) => {
        try {
            const res = await api.put(`/admin/money-requests/${requestId}`, { status });
            toast.success(res.data.message);
            fetchData(); // Refresh the list
        } catch (error) {
            toast.error('Failed to process request.');
        }
    };

    return (
        <article>
            <BackButton />
            <h2>Approve Add Money Requests</h2>
            {requests.length > 0 ? requests.map(req => (
                <article key={req._id} style={{ borderLeft: '4px solid var(--primary)' }}>
                    <div className="grid">
                        <div>
                            <strong>User:</strong> {req.user.username}<br />
                            <strong>Amount:</strong> ₹{req.amount}<br />
                            <strong>Date:</strong> {new Date(req.createdAt).toLocaleString()}
                        </div>
                        <div>
                            <strong>UPI Ref Number:</strong><br />
                            <mark>{req.transactionId}</mark>
                        </div>
                    </div>
                    <footer>
                        <button onClick={() => handleUpdateRequest(req._id, 'approved')} className="secondary">Approve</button>
                        <button onClick={() => handleUpdateRequest(req._id, 'rejected')} className="contrast">Reject</button>
                    </footer>
                </article>
            )) : <p>No pending requests found.</p>}
        </article>
    );
};

export default ApproveMoneyRequestsPage;