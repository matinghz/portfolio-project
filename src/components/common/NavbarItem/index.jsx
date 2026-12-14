import React from 'react'
import { HugeiconsIcon } from '@hugeicons/react'

const NavbarItem = ({ title,iconName }) => {
    return (
        <li className='text-white px-4 py-2 p-0 flex justify-center items-center rounded-full gap-2
         cursor-pointer transition hover:bg-primary-900/27 hover:text-primary-600 hover:font-bold h-10.75'>
            <HugeiconsIcon className='md:hidden' icon={iconName} size={24} />
            <span className='hidden md:block whitespace-nowrap'>{title}</span>
        </li>
    )
}

export { NavbarItem }