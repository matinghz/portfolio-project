import { HugeiconsIcon } from '@hugeicons/react'
import React from 'react'
import * as motion from "motion/react-client"

const ServiceCard = ({ iconName, title, desc }) => {
    return (
        <motion.div
            whileHover={{
                scale: [null, 1.04],
            }}
            transition={{
                duration: 0.01,
                ease: "easeInOut",
            }}

            className='
        flex flex-col p-7 gap-5 h-80 bg-neautral-800
         border border-neutral-600 rounded-4xl
         items-center transition group
         hover:border-secondary-400
        hover:shadow-[0_0_10px_0_var(--color-secondary-400)]
        w-full sm:w-[47.5%] lg:w-[25%] '>
            <div className='
            flex items-center justify-center size-23.75 rounded-full
             bg-secondary-400 text-white transition
             group-hover:shadow-[0_0_10px_0_var(--color-secondary-400)]'>
                <HugeiconsIcon icon={iconName} size={40} />
            </div>

            <div className='flex flex-col gap-2 w-full text-center'>
                <h5 className='text-[20px] text-white font-bold line-clamp-1'>{title}</h5>
                <p className='text-[16px] text-neautral-400 line-clamp-4'>{desc}</p>
            </div>
        </motion.div>
    )
}

export { ServiceCard }