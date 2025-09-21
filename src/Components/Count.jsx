import React, { useEffect, useState } from 'react'

const Count = () => {
    const [count, setcount] = useState(0)


    useEffect(() => {
        console.log("Component rendered or count changed:", count);
    }, [count]);

    return (
        <div className='mb-5 flex flex-col items-center justify-center space-x-5'>
            <p className='text-2xl text-center px-2 py-3'>You clicked {count} times</p>
            <button className='px-2 py-1 text-white bg-blue-500 rounded-2xl' onClick={() => setcount(count + 1)}>Click Me</button>
        </div>
    )
}

export default Count