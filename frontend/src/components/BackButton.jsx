import React from 'react';
import { useNavigate } from 'react-router-dom';
const BackButton = () => {
    const navigate = useNavigate();
    return (
        <button onClick={() => navigate(-1)} className="secondary outline" style={{ marginBottom: '1rem', width: 'fit-content' }}>
            &larr; Back
        </button>
    );
};
export default BackButton;