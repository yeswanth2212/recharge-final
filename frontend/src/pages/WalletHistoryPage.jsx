import React from 'react';
import OrderHistoryPage from './OrderHistoryPage';
import BackButton from '../components/BackButton';
const WalletHistoryPage = () => (
    <article>
        <BackButton />
        <h2>Wallet History</h2>
        <p><strong>Note:</strong> Wallet history currently shows deductions from recharges.</p>
        <OrderHistoryPage />
    </article>
);
export default WalletHistoryPage;