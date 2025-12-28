import React from 'react'

type Props = {}

function page({ }: Props) {
    return (
        <div className='w-full mx-auto py-8 px-4'>

            <h1 className='text-2xl font-bold mb-6'>Payment Integration</h1>
            <div className='w-full p-6 border  border-input rounded-lg  bg-background shadow-sm '>|
                <div className='flex items-center mb-4  '>
                    <div className='w-10 h-10  rounded-full  bg-gradient-to-r from-purple-500  to-indigo-600   justify-center  mr-4 flex items-center '></div>
                </div>
            </div>
        </div>
    )
}

export default page