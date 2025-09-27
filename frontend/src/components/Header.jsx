import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import api from '../api/axiosConfig';

const Modal = ({ children, onClose }) => (
    <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-button" onClick={onClose}>&times;</button>
            {children}
        </div>
    </div>
);

const AddMoneyForm = ({ onClose }) => {
    const [amount, setAmount] = useState('');
    const [transactionId, setTransactionId] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault(); setLoading(true);
        try {
            const res = await api.post('/requests/add-money', { amount, transactionId });
            toast.success(res.data.message);
            onClose();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Submission failed.');
        } finally { setLoading(false); }
    };

    return (
        <article>
            <hgroup><h2>Request to Add Money</h2><h3>Submit your payment details.</h3></hgroup>
            <div style={{ padding: '1rem', border: '1px solid var(--muted-border-color)', borderRadius: 'var(--border-radius)', marginBottom: '1.5rem' }}>
                <p><strong>1. Pay to our UPI ID:</strong> 7013730903@omni</p>
                <p><strong>2. After payment,</strong> fill the form below.</p>
            </div>
            <form onSubmit={handleSubmit}>
                <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Amount You Paid" required />
                <input type="text" value={transactionId} onChange={e => setTransactionId(e.target.value)} placeholder="UPI Ref Number (Transaction ID)" required />
                <button type="submit" aria-busy={loading}>{loading ? 'Submitting...' : 'Submit Request'}</button>
            </form>
        </article>
    );
};

const Header = () => {
    const { user, logout, balance } = useContext(AuthContext);
    const [isModalOpen, setModalOpen] = useState(false);
    const navigate = useNavigate();
    const handleLogout = () => { logout(); navigate('/login'); };
    const homeLink = user ? (user.isAdmin ? '/admin' : '/dashboard') : '/';

    return (
        <>
            <nav className="container">
                <ul><li><strong><Link to={homeLink}>RechargeApp</Link></strong></li></ul>
                <ul>
                    {user ? (
                        <>
                            {!user.isAdmin && (
                                <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <span><strong>{user.username}</strong> | Wallet: ₹{balance.toFixed(2)}</span>
                                    <button onClick={() => setModalOpen(true)} className="outline secondary">Add Money</button>
                                </li>
                            )}
                            <li><a href="#" onClick={handleLogout} role="button" className="secondary">Logout</a></li>
                        </>
                    ) : (
                        <>
                            <li><Link to="/login">Login</Link></li>
                            <li><Link to="/signup" role="button">Sign Up</Link></li>
                        </>
                    )}
                </ul>
            </nav>

            {isModalOpen && (
                <Modal onClose={() => setModalOpen(false)}>
                    <AddMoneyForm onClose={() => setModalOpen(false)} />
                </Modal>
            )}
        </>
    );
};

export default Header;