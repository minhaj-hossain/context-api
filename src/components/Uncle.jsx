import React, { use } from 'react';
import Cousin from './Cousin';
import { NewContext } from '../App';

const Uncle = () => {

    const [name] = use(NewContext);
    return (
        <div>
            uncle
            <Cousin />

            <div>
                {name}
            </div>
        </div>
    );
};

export default Uncle;