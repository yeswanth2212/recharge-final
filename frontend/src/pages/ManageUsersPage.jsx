import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axiosConfig';
import { toast } from 'react-toastify';
import BackButton from '../components/BackButton';
const ManageUsersPage = () => {
    const [users, setUsers] = useState([]);
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await api.get('/admin/users');
                setUsers(res.data);
            } catch (error) { toast.error('Could not load users.'); }
        };
        fetchUsers();
    }, []);
    return (
        <article>
            <BackButton />
            <h2>Manage Users</h2>
            <figure style={{ overflowX: 'auto' }}>
                <table>
                    <thead><tr><th>Username</th><th>Email</th><th>Wallet Balance</th><th>Actions</th></tr></thead>
                    <tbody>
                        {users.map(user => (<tr key={user._id}><td>{user.username}</td><td>{user.email}</td><td>₹{user.walletBalance.toFixed(2)}</td><td><Link to={`/admin/user-history/${user._id}`} role="button" className="outline">View History</Link></td></tr>))}
                    </tbody>
                </table>
            </figure>
        </article>
    );
};
export default ManageUsersPage;