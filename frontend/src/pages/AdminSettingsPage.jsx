import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { toast } from 'react-toastify';
import BackButton from '../components/BackButton';
const AdminSettingsPage = () => {
    const [upiId, setUpiId] = useState('');
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchUpiId = async () => {
            try {
                const res = await api.get('/settings/upi-id');
                setUpiId(res.data.upiId);
            } catch (error) { console.error("No UPI ID set yet."); } 
            finally { setLoading(false); }
        };
        fetchUpiId();
    }, []);
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.put('/admin/settings/upi-id', { upiId });
            toast.success(res.data.message);
        } catch (error) {
            toast.error("Failed to update UPI ID.");
        }
    };
    if (loading) return <p>Loading settings...</p>;
    return (
        <article>
            <BackButton />
            <hgroup><h2>Application Settings</h2><h3>Update your business details here.</h3></hgroup>
            <form onSubmit={handleSubmit}>
                <label htmlFor="upiId">Your Business UPI ID</label>
                <input type="text" id="upiId" value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="e.g., yourname@okbank" required />
                <button type="submit">Save Settings</button>
            </form>
        </article>
    );
};
export default AdminSettingsPage;