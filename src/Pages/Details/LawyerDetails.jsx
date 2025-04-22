import React from 'react';
import { useNavigate, useParams, useLoaderData } from 'react-router';
import { ToastContainer, toast } from 'react-toastify'; // Import Toastify components
import assets from '../../assets/Frame.png';
import LawyerNotFound from '../LawyerNotFound/LawyerNotFound';
import { addToStoredDB } from '../Utilities/addToDB';
import 'react-toastify/dist/ReactToastify.css'; // Import styles for Toastify

const LawyerDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const singleId = parseInt(id);
    const data = useLoaderData();
    const singleDetails = !isNaN(singleId) && data.find(detail => detail.id === singleId);

    if (!singleDetails) {
        return <LawyerNotFound />;
    }

    const { photo_url, consultation_fee, available_days, name, specialty, experience_years, license_no } = singleDetails;
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    const isAvailableToday = available_days.includes(today);

    const handleAppointment = (id) => {
        addToStoredDB(id);  
        toast.success('Your appointment has been successfully booked!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        });
    };

    const handleBookNow = (id) => {
        handleAppointment(id); 
        navigate('/booking');
    };

    return (
        <div className='mt-10'>
            <div>
                <div className='text-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl py-10 lg:mb-7'>
                    <h1 className='lg:text-3xl font-bold lg:mb-2'>Lawyer's Profile Details</h1>
                    <p>Here You Can See Your Selected Lawyer's Bio Data</p>
                </div>
                <div className=' mb-10'>
                    <div className="card py-10 px-5 card-side bg-base-100 shadow-2xl border border-solid border-[rgba(255,255,255,0.15)]">
                        <figure>
                            <img className='w-56 h-60 rounded-2xl' src={photo_url} alt="Lawyer" />
                        </figure>
                        <div className="card-body">
                            <div className='flex'>
                                <h1 className='text-[#176AE5] px-4 py-1 bg-[rgba(23,106,229,0.1)] rounded-full ml-3'>{experience_years}+ Years Experience</h1>
                            </div>
                            <h2 className="card-title">{name}</h2>
                            <div className='flex'>
                                <p className='text-gray-300 inline-block'>{specialty}</p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="font-semibold lg:text-[24px]">Availability:</span>
                                {available_days.map((day, index) => (
                                    <span key={index} className="bg-blue-100 text-blue-800 border border-blue-300 rounded-full px-3 py-1 text-sm font-medium">
                                        {day}
                                    </span>
                                ))}
                            </div>
                            <p>License No: {license_no}</p>
                            <h1 className='font-bold text-[20px]'>Consultation Fee: <span className='text-green-500'>Taka: {consultation_fee}</span></h1>
                            <button onClick={() => navigate(-1)} className='btn btn-outline'>Back</button>
                        </div>
                    </div>
                </div>

                <div className='border border-gray-600'>
                    <div className='py-5'>
                        <h1 className='text-4xl font-bold text-center'>Book an Appointment</h1>
                        <hr className="border-t border-dashed border-gray-500 my-4 mx-7 pt-3" />
                        <div className='flex justify-between mx-7'>
                            <h1 className='text-[20px]'>Availability:</h1>
                            <h1 className={`text-[20px] ${isAvailableToday ? 'text-green-700 bg-green-200' : 'text-red-700 bg-red-200'} px-4 py-1 rounded-full font-bold`}>
                                Lawyer {isAvailableToday ? 'Available Today' : 'Not Available Today'}
                            </h1>
                        </div>
                        <hr className="border-t border-dashed border-gray-500 my-4 mx-7 " />
                    </div>
                    <h1 className='px-5 flex items-center mx-36 py-1 rounded-md text-center text-[#FFA000] bg-[rgba(255,160,0,0.1)]'>
                        <span><img className='mr-2' src={assets} alt="" /></span> Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.
                    </h1>
                    <div className='text-center mb-10'>
                        {/* Remove Link and directly handle button click */}
                        <button onClick={() => handleBookNow(id)} className='btn btn-block rounded-full mt-20 btn-accent'>Book Appointment Now</button>
                    </div>
                </div>
            </div>

            {/* ToastContainer for displaying toast messages */}
            <ToastContainer />
        </div>
    );
};

export default LawyerDetails;
