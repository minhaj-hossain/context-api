import React, { use, useContext } from 'react';
import { NewContext, UserContext } from '../App';

const Cousin = () => {

    const some = use(UserContext)
    const [name, setName] = useContext(NewContext)

    const handleName = () => {
        setName('Peyare')
    }

    return (
        <div>
            cousin
            <div>
                {some}
            </div>

            <button className='bg-black rounded-md p-4 text-white' onClick={handleName}>set your name</button>

            {name}
        </div>
    );
};

export default Cousin;