import React from 'react';
import { removeFromStoredDB } from '../Utilities/addToDB';
import { toast } from 'react-toastify';
import LawyerChart from '../LawyerChart/LawerChart';

const Lawyer = ({ lawyer, onCancel }) => {
    const notify = () => toast.success("Appointment Canceled Successfully!");

    const { id, name, specialty, consultation_fee } = lawyer;

    const handleCancel = () => {
        removeFromStoredDB(id);
        onCancel(id);
        notify();
    };

    return (
        <div className="mt-7 p-4 border-2 border-violet-500 rounded-xl mb-4">
            <div>
                <LawyerChart lawyers={[lawyer]} />
            </div>
            <div className='p-4 rounded-md mb-4 border border-gray-500'>
                <div className='flex justify-between'>
                    <div>
                        <h1 className='font-bold'>{name}</h1>
                        <p>{specialty}</p>
                    </div>
                    <aside>
                        <p className='font-semibold'>Appointment Fee: {consultation_fee}</p>
                    </aside>
                </div>
                <hr className="border-t border-dashed border-gray-500 my-4 mx-7 pt-3" />
                <div className='text-center'>
                    <button
                        className='btn btn-block btn-error btn-dash'
                        onClick={handleCancel}
                    >
                        Cancel Appointment
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Lawyer;
