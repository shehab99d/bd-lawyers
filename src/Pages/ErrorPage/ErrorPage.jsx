import React from 'react';
import { Link } from 'react-router-dom';

const ErrorPage = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100 px-4 text-center">
            <img
                className="w-64 lg:w-96 rounded-2xl mb-8 shadow-xl"
                src="https://i.ibb.co/sdn1Mx39/shutterstock-479042983.jpg"
                alt="Error Illustration"
            />
            <h1 className="text-5xl font-extrabold text-red-600 mb-4">404</h1>
            <p className="text-2xl font-semibold text-gray-700 mb-2">Oops! Page Not Found</p>
            <p className="text-md text-gray-500 mb-6">The page you’re looking for doesn’t exist or has been moved.</p>
            <Link to="/">
                <button className="px-6 py-3 bg-red-500 hover:bg-red-600 transition-all duration-300 text-white rounded-lg font-semibold shadow-lg">
                    ← Back to Home
                </button>
            </Link>
        </div>
    );
};

export default ErrorPage;
