import React from 'react'

const CardTag = ({ title }) => {
    return (
        <li className='flex text-[12px] items-center px-2 py-1 border border-neautral-600 text-neautral-400 rounded-full
        w-fit'>
            {title}
        </li>
    )
}

export { CardTag }