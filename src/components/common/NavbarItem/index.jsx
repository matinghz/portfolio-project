import React from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link } from 'react-router-dom'

const NavbarItem = ({ title, iconName, isActive, linkUrl = "" }) => {

    console.log("linkUrl ==>", linkUrl)

    return (
        <Link to={`#${linkUrl}`}>
            <li
                className={`text-white px-4 py-2 p-0 flex justify-center items-center rounded-full gap-2
            cursor-pointer transition hover:bg-primary-900/27 hover:text-primary-600 hover:font-bold h-10.75
            ${isActive ? 'bg-primary-900/27 text-primary-600! font-bold' : 'text-white bg-transparent font-normal'}`}>
                <HugeiconsIcon className='md:hidden' icon={iconName} size={24} />
                <span className='hidden md:block whitespace-nowrap'>
                    {title}
                </span>
            </li>
        </Link>
    )
}

export { NavbarItem }