import React, { createContext, useState, useEffect } from 'react';
import jwtDecode from 'jwt-decode';
import api from '../api/axiosConfig';
export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [balance, setBalance] = useState(0);
    const fetchBalance = async (currentUser) => {
        if (currentUser && !currentUser.isAdmin) {
            try {
                const res = await api.get('/recharges/balance');
                setBalance(res.data.walletBalance);
            } catch (error) { console.error('Failed to fetch balance', error); }
        }
    };
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decodedToken = jwtDecode(token);
                if (decodedToken.exp * 1000 < Date.now()) logout();
                else {
                    const currentUser = { token, ...decodedToken };
                    setUser(currentUser);
                    fetchBalance(currentUser);
                }
            } catch (error) { logout(); }
        }
    }, []);
    const login = (loginData) => {
        const { token, user: userData } = loginData;
        localStorage.setItem('token', token);
        const decodedToken = jwtDecode(token);
        setUser({ token, ...decodedToken });
        if (userData && userData.walletBalance !== undefined) {
            setBalance(userData.walletBalance);
        } else if (!decodedToken.isAdmin) {
            fetchBalance({ token, ...decodedToken });
        }
    };
    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        setBalance(0);
    };
    const updateBalance = (newBalance) => setBalance(newBalance);
    return (
        <AuthContext.Provider value={{ user, login, logout, balance, updateBalance, fetchBalance }}>
            {children}
        </AuthContext.Provider>
    );
};