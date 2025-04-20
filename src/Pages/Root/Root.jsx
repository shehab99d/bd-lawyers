import React from 'react';
import NavBar from '../../components/Hreader/NavBar';
import { Outlet } from 'react-router';
import Footer from '../../components/Hreader/Footer/Footer';

const Root = () => {
    return (
        <div className='max-w-[1500px] mx-auto'>
            <NavBar></NavBar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;