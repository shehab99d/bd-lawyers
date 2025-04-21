import React, { Component } from 'react';
import {
    createBrowserRouter,
} from "react-router-dom";
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Home from '../Pages/ErrorPage/Home/Home';
import LawyerDetails from '../Pages/Details/LawyerDetails';
import Bookings from '../Pages/Bookings/Bookings';
import Blog from '../Pages/Blogs/Blog';


export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <ErrorPage></ErrorPage>,
        children:[
            {
                index: true,
                loader:() => fetch('/Blog.json'),
                path: '/',
                Component: Home,
            },
            {
                path: '/details/:id',
                loader:() => fetch('/Blog.json'),
                Component: LawyerDetails
            },
            {
                path:'/booking',
                loader:() => fetch('/Blog.json'),
                Component: Bookings,
            },
            {
                path: 'blogs',
                Component: Blog,
            }
        ]
    },
]);