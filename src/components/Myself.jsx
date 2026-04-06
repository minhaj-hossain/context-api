import React, { use } from 'react';
import { UserContext } from '../App';

const Myself = () => {


    const name = use(UserContext)

    return (
        <div>
            Minhaj(myself)

            <div>
                {name}
            </div>

        </div>
    );
};

export default Myself;