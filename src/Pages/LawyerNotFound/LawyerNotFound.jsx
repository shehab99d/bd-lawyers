import React from 'react';
import { useNavigate } from 'react-router-dom';

const LawyerNotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
            <h2 className="text-4xl font-bold text-red-500 mb-4">Lawyer Not Found</h2>
            <p className="mb-6 text-gray-500">
                The lawyer you're looking for does not exist. Please check the URL.
            </p>
            <button
                className="btn btn-info"
                onClick={() => navigate('/')}
            >
                ⬅ Back to Home
            </button>
        </div>
    );
};

export default LawyerNotFound;
