import React from 'react';
import Banner from '../../Banner/Banner';
import BestLawyers from '../../BestLawyers/BestLawyers';
import { useLoaderData } from 'react-router';
import Services from '../../Services/Services';
import Bookings from '../../Bookings/Bookings';

const Home = () => {
    const data = useLoaderData();
    
    return (
        <div>
            <Banner></Banner>
            <BestLawyers data={data}></BestLawyers>
            <Services></Services>
        </div>
    );
};

export default Home;