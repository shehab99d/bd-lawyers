import React from 'react';
import {
    createBrowserRouter,
} from "react-router";
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Banner from '../Pages/Banner/Banner';
import BestLawyers from '../Pages/BestLawyers/BestLawyers';
import Home from '../Pages/ErrorPage/Home/Home';

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <ErrorPage></ErrorPage>,
        children:[
            {
                index: true,
                path: '/',
                Component: Home,
            },
        ]
    },
]);