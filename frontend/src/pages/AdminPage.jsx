import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaListAlt, FaUsers, FaPlusCircle, FaSync, FaCheckCircle, FaCog } from 'react-icons/fa';
import api from '../api/axiosConfig';
import { toast } from 'react-toastify';

const AdminMenuItem = ({ to, icon, title, subtitle }) => (
    <Link to={to} className="menu-item">
        <article>
            <div className="menu-item-icon">{icon}</div>
            <hgroup>
                <h4>{title}</h4>
                <h5>{subtitle}</h5>
            </hgroup>
        </article>
    </Link>
);

const AdminPage = () => {
    const [stats, setStats] = useState({ count: 0, amount: 0 });
    const fetchStats = async () => {
        try {
            const res = await api.get('/admin/stats/today');
            setStats({
                count: res.data.todayRechargeCount,
                amount: res.data.todayRechargeAmount
            });
            toast.success("Stats updated!");
        } catch (error) {
            console.error("Failed to fetch stats", error);
            toast.error("Could not update stats.");
        }
    };
    useEffect(() => { fetchStats(); }, []);

    return (
        <main>
            <h2>Admin Dashboard</h2>
            <article>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h4>Today's Stats</h4>
                    <button onClick={fetchStats} className="outline secondary" style={{ width: 'fit-content' }}>
                        <FaSync /> Refresh
                    </button>
                </div>
                <div className="grid">
                    <p><strong>Total Recharges: {stats.count}</strong></p>
                    <p><strong>Total Amount: ₹{stats.amount.toFixed(2)}</strong></p>
                </div>
            </article>
            <div className="grid">
                <AdminMenuItem
                    to="/admin/requests"
                    icon={<FaListAlt size={40} />}
                    title="Recharge Requests"
                    subtitle="Approve or reject"
                />
                <AdminMenuItem
                    to="/admin/money-requests"
                    icon={<FaCheckCircle size={40} />}
                    title="Approve Money"
                    subtitle="Verify payment requests"
                />
                <AdminMenuItem
                    to="/admin/users"
                    icon={<FaUsers size={40} />}
                    title="Manage Users"
                    subtitle="View all users"
                />
                 <AdminMenuItem
                    to="/admin/add-balance"
                    icon={<FaPlusCircle size={40} />}
                    title="Add Balance"
                    subtitle="Manually add funds"
                />
                <AdminMenuItem
                    to="/admin/settings"
                    icon={<FaCog size={40} />}
                    title="Settings"
                    subtitle="Update your UPI ID"
                />
            </div>
        </main>
    );
};
export default AdminPage;