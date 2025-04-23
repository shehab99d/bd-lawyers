import React from 'react';
import { useLoaderData } from 'react-router';
import BlogInfo from '../BlogInfo/BlogInfo';

const Blog = () => {
    const data = useLoaderData()
    console.log(data);
    
    return (
        <div>
            <div className='text-center my-10'>
                <h1 className='font-bold lg:text-4xl'>Blogs</h1>
                <p className='text-gray-400 mt-2'>Let's explore some basic concept that will make you a good developer</p>
                <div className='my-10'>
                    {
                        data.map(singleData => <BlogInfo key={singleData.id} singleData={singleData}></BlogInfo>)
                    }
                </div>
            </div>
        </div>
    );
};

export default Blog;