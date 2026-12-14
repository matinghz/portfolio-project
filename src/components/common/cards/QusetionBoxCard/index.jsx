import { ArrowDown01Icon, ArrowUp01Icon, HelpCircleIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import React, { useState } from 'react'

const QusetionBoxCard = ({ question = "سوال", answer = "جواب", isOPen = false }) => {

    const [open, setOpen] = useState(false);

    const boxToggler = () => {
        setOpen(!open);
    }

    return (
        <div
            onClick={boxToggler}
            className={`
                ${open ? "border-secondary-400" : "border-neautral-600"}
             flex flex-col gap-2 px-5 py-4 rounded-3xl
              bg-neautral-800 border 
               cursor-pointer transition-all
               `}>

            <div className='flex gap-6 justify-between'>
                <div className='flex gap-3'>
                    <HugeiconsIcon
                        className={`${open ? "text-secondary-400" : "text-white"}`}
                        icon={HelpCircleIcon}
                        size={28}
                    />
                    <h5 className={`${open ? "text-secondary-400" : "text-white"} text-[20px] font-bold select-none`}>
                        {question}
                    </h5>
                </div>

                {
                    open ? <HugeiconsIcon className='text-secondary-400' icon={ArrowUp01Icon} size={28} />
                        : <HugeiconsIcon className='text-white' icon={ArrowDown01Icon} size={28} />
                }
            </div>

            <p className={`${open ? "block" : "hidden"} text-white`}>
                {answer}
            </p>
        </div>
    )
}

export { QusetionBoxCard }