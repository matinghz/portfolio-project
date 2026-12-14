import React from 'react'
import * as motion from "motion/react-client"

const AboutMeTag = ({ number = "0", title = "عنوان", customeStyle, reverse = false }) => {
    return (
        <motion.div
            animate={{
                y: reverse ? [0, 20, 0] : [20, 0, 20],
            }}
            transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
            }}

            className={`
            ${customeStyle}
            flex flex-col px-5 py-2 rounded-2xl bg-white/10
            backdrop-blur-xl border border-white/20 
             w-fit h-fit absolute
            `}>
            <span className='text-[32px] font-bold text-white'>{"+" + number}</span>
            <span className='text-[16px] text-white'>{title}</span>
        </motion.div>
    )
}

export { AboutMeTag }