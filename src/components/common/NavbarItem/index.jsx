import React from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link } from 'react-router-dom'

const NavbarItem = ({ title, iconName, isActive, linkUrl = "" }) => {

    console.log("linkUrl ==>", linkUrl)

    return (
        <Link to={`#${linkUrl}`}>
            <li
                className={`text-white px-3 py-2 p-0 flex justify-center items-center rounded-full gap-0.5
            cursor-pointer transition hover:bg-primary-900/27 hover:text-primary-600 hover:font-bold h-10.75
             max-sm:flex-col max-md:h-fit
            ${isActive ? 'bg-primary-900/27 text-primary-600! font-bold' : 'text-white bg-transparent font-normal'}`}>
                <HugeiconsIcon className='md:hidden' icon={iconName} size={24} />
                <span className=' whitespace-nowrap max-sm:text-[12px]'>
                    {title}
                </span>
            </li>
        </Link>
    )
}

export { NavbarItem }