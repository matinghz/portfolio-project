import React from "react";
import * as motion from "motion/react-client"

const SkillCard = ({ imgSrc, percent, title, customeStyle, reverse = false }) => {
    return (
        <motion.div
            animate={{
                y: reverse ? [0, 100, 0] : [100, 0, 100],
            }}
            transition={{
                duration: 7,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
            }}

            className={`${customeStyle} group flex flex-col gap-3 text-center w-[47%] lg:w-[14%]`}
        >
            <div className="relative rounded-3xl p-px overflow-hidden">
                {/* Border Gradient */}
                <div className="absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[linear-gradient(135deg,#32D8FF_20%,#2A2A2A_34%,#2A2A2A_63%,#32D8FF_80%)]" />

                {/* Card */}
                <div className="relative w-full flex flex-col gap-3 p-4 rounded-3xl bg-neautral-800 items-center justify-center">
                    <img className="size-20" src={imgSrc} alt="" />

                    <span className="text-2xl font-bold text-white">{percent + "%"}</span>
                </div>
            </div>

            <span className="text-[20px] text-white transition-colors duration-300 group-hover:text-cyan-400">
                {title}
            </span>
        </motion.div>
    );
};

export { SkillCard };