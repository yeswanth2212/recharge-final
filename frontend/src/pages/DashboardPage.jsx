import React, { useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaMobileAlt, FaSatelliteDish, FaHistory, FaWallet } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';

const DashboardMenuItem = ({ to, icon, title, subtitle }) => (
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

const DashboardPage = () => {
    const { fetchBalance } = useContext(AuthContext);

    useEffect(() => {
        fetchBalance();
    }, []);

    return (
        <main>
            <h2>Dashboard</h2>
            <div className="grid">
                <DashboardMenuItem 
                    to="/recharge/mobile" 
                    icon={<FaMobileAlt size={40} />} 
                    title="Mobile Recharge" 
                    subtitle="Prepaid & Postpaid" 
                />
                <DashboardMenuItem 
                    to="/recharge/dth" 
                    icon={<FaSatelliteDish size={40} />} 
                    title="DTH Recharge" 
                    subtitle="Pay your TV bill" 
                />
                <DashboardMenuItem 
                    to="/history/orders" 
                    icon={<FaHistory size={40} />} 
                    title="Order History" 
                    subtitle="View all transactions" 
                />
                <DashboardMenuItem 
                    to="/history/wallet" 
                    icon={<FaWallet size={40} />} 
                    title="Wallet History" 
                    subtitle="Check your balance log" 
                />
            </div>
        </main>
    );
};
export default DashboardPage;