import { ArrowLeft02Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import React from 'react'

const SliderButton = ({ variant = "primary", direction = "left", outline = false, disabled = false }) => {

    const varinats = {
        primary: outline
            ? "border border-primary-600 text-primary-600 hover:border-primary-700 hover:text-primary-700 active:border-primary-800 active:text-primary-800"
            : "text-white bg-primary-600 hover:bg-primary-700 active:bg-primary-800",
        secondary: outline
            ? "border border-secondary-600 text-secondary-600 hover:border-secondary-700 hover:text-secondary-700 active:border-secondary-800 active:text-secondary-800"
            : "text-white bg-secondary-600 hover:bg-secondary-700 active:bg-secondary-800",
    }

    return (
        <button
            disabled={disabled}
            className={`
         ${varinats[variant]}
           flex justify-center items-center rounded-full size-10 transition disabled:cursor-not-allowed cursor-pointer 
           `}>
            <HugeiconsIcon
                icon={direction === "left" ? ArrowLeft02Icon : ArrowRight02Icon}
                size={20}
            />
        </button>
    )
}

export { SliderButton }