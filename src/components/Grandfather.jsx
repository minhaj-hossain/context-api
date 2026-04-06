import React from 'react';
import Father from './Father';
import Uncle from './Uncle';

const Grandfather = () => {
    return (
        <div className='flex justify-between'>
            grandfather
            <Father />
            <Uncle />
        </div>
    );
};

export default Grandfather;