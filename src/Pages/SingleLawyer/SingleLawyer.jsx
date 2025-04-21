import React from 'react';
import { Link } from 'react-router';

const SingleLawyer = ({ lawyer }) => {
    return (
        <div>
            <div className="card py-10 px-5 card-side bg-base-100 shadow-2xl border border-solid border-[rgba(255,255,255,0.15)]">
                <figure>
                    <img className='w-56 h-60 rounded-2xl'
                        src={lawyer.photo_url}
                        alt="Movie" />
                </figure>
                <div className="card-body">
                    <div className='flex'>
                        <h1 className='text-green-500 px-4 py-1 rounded-full  bg-[rgba(9,152,47,0.1)]'>
                            Available
                        </h1>
                        <h1 className='text-[#176AE5] px-4 py-1 bg-[rgba(23,106,229,0.1)] rounded-full ml-3'>{lawyer.experience_years}+ Years Experience</h1>
                        <h1></h1>
                    </div>
                    <h2 className="card-title">{lawyer.name}</h2>
                    <p className='text-gray-300'>{lawyer.specialty}</p>
                    <p>License No: {lawyer.license_no}</p>
                    <Link to={`/details/${lawyer.id}`} ><button className="btn rounded-full btn-dash btn-info lg:px-32">View Details</button></Link>    
                </div>
            </div>
        </div>
    );
};

export default SingleLawyer;