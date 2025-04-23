import React from 'react';
import { Helmet } from 'react-helmet';

const MyPage = () => {
    return (
        <div>
            <Helmet>
                <title>My Page Title</title>
            </Helmet>
            <h1>Welcome to My Page</h1>
        </div>
    );
};

export default MyPage;
