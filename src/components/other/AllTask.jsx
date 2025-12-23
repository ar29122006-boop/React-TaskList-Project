import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
    const [userData,setUserData] = useContext(AuthContext)
    return (
        <div className='bg-[#1c1c1c] p-5 rounded mt-5'>
            <div className='bg-red-400 mb-2 py-2 px-4 flex justify-between rounded'>
                <h2 className='w-1/5 text-lg font-medium'>Employee Name</h2>
                <h3 className='w-1/5 text-lg font-medium'>New Task</h3>
                <h5 className='w-1/5 text-lg font-medium'>Active Task</h5>
                <h5 className='w-1/5 text-lg font-medium'>Completed</h5>
                <h5 className='w-1/5 text-lg font-medium'>Failed</h5>
            </div>
            <div>
                {userData.map(function (elem, idx) {
                    return <div key={idx} className='border-2 border-emerald-500 mb-2 py-2 px-4 flex justify-between rounded'>
                        <h2 className='w-1/5 text-lg font-medium'>{elem.firstName}</h2>
                        <h3 className='w-1/5 text-blue-400 text-lg font-medium'>{elem.newTaskCount}</h3>
                        <h5 className='w-1/5 text-yellow-300 text-lg font-medium'>{elem.activeCount}</h5>
                        <h5 className='w-1/5 text-white text-lg font-medium'>{elem.completedCount}</h5>
                        <h5 className='w-1/5 text-red-600 text-lg font-medium'>{elem.failedCount}</h5>
                    </div>

                })}
            </div>


        </div>
    )
}

export default AllTask
