import React, { useState, useEffect } from 'react';
import NavBar from '../../components/Hreader/NavBar';
import { Outlet } from 'react-router';
import Footer from '../../components/Hreader/Footer/Footer';
import Loader from '../../Pages/Loader/Loader';  // Importing the loader component

const Root = () => {
    const [loading, setLoading] = useState(true);  // State to track loading

    useEffect(() => {
        // Simulating a fetch request or delay to show the loading spinner
        const timer = setTimeout(() => {
            setLoading(false);  // Set loading to false after 2 seconds
        }, 2000);

        return () => clearTimeout(timer);  // Cleanup timer on unmount
    }, []);

    return (
        <div className='max-w-[1500px] mx-auto'>
            <NavBar />
            
            {loading ? (
                <Loader />  // Show Loader when loading is true
            ) : (
                <Outlet />  // Show Outlet (child route) when loading is false
            )}
            
            <Footer />
        </div>
    );
};

export default Root;
