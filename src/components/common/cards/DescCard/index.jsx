import { CircleArrowLeft02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import React from 'react'

const DescCard = ({ title = "عنوان", desc = "توضیحات" }) => {
    return (
        <div className='flex flex-col gap-2 px-8 py-6 rounded-4xl bg-neautral-800 border border-neutral-600'>
            <div className='flex gap-5'>
                <HugeiconsIcon className='text-primary-600' icon={CircleArrowLeft02Icon} size={28} />
                <h6 className='text-white text-[20px] font-bold'>{title}</h6>
            </div>
            <p className='px-12 text-neautral-400 line-clamp-2'>{desc}</p>
        </div>
    )
}

export { DescCard }