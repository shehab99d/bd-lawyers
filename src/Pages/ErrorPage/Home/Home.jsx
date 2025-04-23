import React from 'react';
import { Helmet } from 'react-helmet';
import Banner from '../../Banner/Banner';
import BestLawyers from '../../BestLawyers/BestLawyers';
import Services from '../../Services/Services';
import { useLoaderData } from 'react-router';

const Home = () => {
    const data = useLoaderData();

    return (
        <div>
            <Helmet>
                <title>BD Lawyers</title>
                <link rel="icon" type="image/jpeg" href="/favicon.ico" />
            </Helmet>


            <Banner />
            <BestLawyers data={data} />
            <Services />
        </div>
    );
};

export default Home;
