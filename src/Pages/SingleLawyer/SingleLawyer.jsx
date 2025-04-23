import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SingleLawyer = ({ lawyer }) => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleViewDetails = () => {
        setLoading(true);
        setTimeout(() => {
            navigate(`/details/${lawyer.id}`);
        }, 800);
    };

    return (
        <div className="card py-10 px-5 card-side bg-base-100 shadow-2xl border border-solid border-[rgba(255,255,255,0.15)]">
            <figure>
                <img className="w-56 h-60 rounded-2xl" src={lawyer.photo_url} alt="Lawyer" />
            </figure>
            <div className="card-body">
                <div className="flex">
                    <h1 className="text-green-500 px-4 py-3  lg:py-1 rounded-full bg-[rgba(9,152,47,0.1)]">Available</h1>
                    <h1 className="text-[#176AE5] px-4 py-1 bg-[rgba(23,106,229,0.1)] rounded-full ml-3">{lawyer.experience_years}+ Years Experience</h1>
                </div>
                <h2 className="card-title">{lawyer.name}</h2>
                <p className="text-gray-300">{lawyer.specialty}</p>
                <p>License No: {lawyer.license_no}</p>

                <button onClick={handleViewDetails} className="btn rounded-full btn-dash btn-info lg:px-32 flex items-center justify-center">
                    {loading ? (
                        <span className="loading loading-spinner loading-sm text-white"></span>
                    ) : (
                        'View Details'
                    )}
                </button>
            </div>
        </div>
    );
};

export default SingleLawyer;
