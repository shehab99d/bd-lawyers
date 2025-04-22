import React, { useEffect, useState } from 'react';
import { useNavigation } from 'react-router-dom';

const Loader = () => {
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        
        if (navigation.state === 'loading') {
            setLoading(true);
        } else {
            setLoading(false);
        }
    }, [navigation.state]);  

    if (!loading) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-60">
            {/* DaisyUI Spinner */}
            <span className="loading loading-spinner loading-lg text-info"></span>
        </div>
    );
};

export default Loader;
