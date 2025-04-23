import React from 'react';
import {
    createBrowserRouter,
} from "react-router-dom";
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Home from '../Pages/ErrorPage/Home/Home';
import LawyerDetails from '../Pages/Details/LawyerDetails';
import Bookings from '../Pages/Bookings/Bookings';
import Blog from '../Pages/Blogs/Blog';

const fetchData = async () => {
    const res = await fetch('/Blog.json');
    return res.json();
}
const data = async () =>{
    const res = await fetch('/Blogs.json');
    return res.json();
}

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,   
        errorElement: <ErrorPage />, 
        children: [
            {
                index: true,
                loader: fetchData,
                path: '/',
                element: <Home />, 
            },
            {
                path: '/details/:id',
                loader: fetchData,
                element: <LawyerDetails />
            },
            {
                path: '/booking',
                loader: fetchData,
                element: <Bookings />,  
            },
            {
                path: 'blogs',
                loader: data,
                element: <Blog />, 
            }
        ]
    },
]);
