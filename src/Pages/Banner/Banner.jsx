import React from 'react';
import Assets from '../../assets/banner-img-1.png'
const Banner = () => {
    return (
        <div>
            <div
                className="hero lg:h-[550px] mt-10 rounded-3xl overflow-hidden mb-10"
                style={{
                    backgroundImage: `url(${Assets})`
                }}
            >
                <div className="hero-overlay"></div>
                <div className="hero-content text-neutral-content text-center">
                    <div className="">
                        <h1 className="mb-5 lg:text-5xl text-[20px] lg:pt-0 pt-10 font-bold leading-tight">It avoids subjective claims or exaggeration <br />that might raise red flags legally</h1>
                        <p className="mb-5 text-gray-300">
                        Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or <br />urgent consultation, book appointments in minutes and receive quality care you can trust.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;