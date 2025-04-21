import React, { useState } from 'react';
import SingleLawyer from '../SingleLawyer/SingleLawyer';

const BestLawyers = ({ data }) => {
    const [showAll, setShowAll] = useState(false);
    const showAllLawyers = showAll ? data : data.slice(0, 6);

    return (
        <div className='mt-12'>
            <h1 className='text-center font-bold text-4xl mb-3'>Our Best Lawyers</h1>
            <p className='text-center text-gray-300 mb-7 lg:mx-0 mx-4'>
                Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience. Whether it's a routine checkup <br />
                or urgent consultation, book appointments in minutes and receive quality care you can trust.
            </p>

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-7'>
                {
                    showAllLawyers.map(lawyer => (
                        <SingleLawyer key={lawyer.id} lawyer={lawyer} />
                    ))
                }
            </div>

            <div className='text-center mt-7'>
                <button
                    className='btn btn-success mb-10'
                    onClick={() => setShowAll(!showAll)}
                >
                    {showAll ? 'Hide' : 'Show All Lawyers'}
                </button>
            </div>
        </div>
    );
};

export default BestLawyers;
