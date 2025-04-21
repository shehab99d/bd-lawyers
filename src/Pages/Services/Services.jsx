import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import assets from '../../assets/fi_18717390.png';
import stars from '../../assets/fi_7804340.png';
import hammer from '../../assets/icons8-judge-hammer-96 1.png';
import group from '../../assets/Group.png';

const Services = () => {
    const { ref, inView } = useInView({
        triggerOnce: false,
        threshold: 0.3,
    });

    const duration = 6;

    const stats = [
        { img: assets, end: 199, label: "Total Lawyers" },
        { img: stars, end: 467, label: "Total Lawyers" },
        { img: hammer, end: 1900, label: "Total Lawyers" },
        { img: group, end: 300, label: "Total Lawyers" }
    ];

    return (
        <div className='mt-20 mb-20'>
            <h1 className='text-center text-4xl font-bold'>We Provide Best Law Services</h1>
            <p className='text-gray-300 text-center mt-5 mb-7'>
                Our platform connects you with verified, experienced Lawyers across various specialities — all at your convenience.
            </p>

            <div ref={ref} className='grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 md:mx-auto'>
                {
                    stats.map((item, index) => (
                        <div key={index} className='md:mb-10 border border-gray-500 mr-7 bg-blue-400 text-black rounded-2xl'>
                            <div className='py-14 pl-10 '>
                                <img className='mb-5' src={item.img} alt="" />
                                <h1 className='text-5xl font-bold mb-5'>
                                    {inView && <CountUp end={item.end} duration={duration} />}+
                                </h1>
                                <p className='text-[24px]'>{item.label}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default Services;
