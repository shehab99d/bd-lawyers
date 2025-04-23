import React, { useEffect, useState } from 'react';
import { Link, useLoaderData, useLocation } from 'react-router';
import { getStoredLawyers, removeFromStoredDB } from '../Utilities/addToDB';
import Lawyer from '../Lawyer/Lawyer';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Bookings = () => {
    const [lawyers, setLawyers] = useState([]);
    const data = useLoaderData();
    const location = useLocation();

    useEffect(() => {
        if (location.state?.toastMsg) {
            toast.success(location.state.toastMsg);
        }

        const storedLawyerData = getStoredLawyers();
        const ConvertedStoredLawyer = storedLawyerData.map(id => parseInt(id));
        const Appointment = data.filter(lawyer => ConvertedStoredLawyer.includes(lawyer.id));
        setLawyers(Appointment);
    }, [data, location]);

    const handleCancel = (id) => {
        removeFromStoredDB(id);
        setLawyers(prevLawyers => prevLawyers.filter(lawyer => lawyer.id !== id));
    };

    return (
        <div className='my-10 first-div'>
            <ToastContainer />
            {
                lawyers.length === 0 ? (
                    <div className='text-center bg-amber-400 rounded-2xl py-10'>
                        <h1 className='text-4xl font-bold text-black'>You Have Not Booked Any Appointment Yet</h1>
                        <p className='text-blue-700 mt-3'>
                            Our Platform Contracts You With Verified, Experienced Lawyers Across Various Specialties — All At Your Convenience
                        </p>
                        <Link to='/'><button className='btn btn-info mt-4'>Back To Appointment</button></Link>
                    </div>
                ) : (
                    
                    <div className='second-div my-10'>
                        
                        <h1 className='text-center text-4xl font-bold'>My Today Appointments</h1>
                        <p className='text-gray-400 text-center mt-2'>
                            Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.
                        </p>
                        {
                            lawyers.map(lawyer => (
                                <Lawyer
                                    key={lawyer.id}
                                    lawyer={lawyer}
                                    onCancel={handleCancel}
                                />
                            ))
                        }
                    </div>
                )
            }
        </div>
    );
};

export default Bookings;
