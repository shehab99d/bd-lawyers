import React from 'react';

const BlogInfo = ({ singleData }) => {
    console.log(singleData);

    return (
        <div className='border border-b-gray-400 mb-5 rounded-xl border-dashed'>
            <div className='lg:py-7 lg:mx-7 md:mx-5 mx-3'>
                <h1 className='text-4xl font-bold mb-3 text-amber-400'>Question No :{singleData.id}</h1>
                <h1 className='text-3xl font-bold text-emerald-400'>Question: {singleData.question}</h1>
                <hr className="border-t border-dashed border-gray-500 my-4 mx-7 pt-3" />
                <h1 className='text-indigo-500'>Answer: {singleData.info}</h1>
            </div>
        </div>
    );
};

export default BlogInfo;