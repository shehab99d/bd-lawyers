import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const TriangleBar = (props) => {
    const { fill, x, y, width, height } = props;
    return (
        <path
            d={`M${x},${y + height}
         L${x + width / 2},${y}
         L${x + width},${y + height}
         Z`}
            stroke="none"
            fill={fill}
        />
    );
};

const LawyerChart = ({ lawyers }) => {
    return (
        <div className="w-full h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={lawyers}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar
                        dataKey="consultation_fee"
                        fill="#8884d8"
                        shape={<TriangleBar />}
                        label={{ position: 'top' }}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default LawyerChart;
