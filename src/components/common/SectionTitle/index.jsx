import React from 'react'

const SectionTitle = ({ shortTitle, sectionTitle, direction = "center" }) => {

    return (
        <div className={`
        ${direction === "center" ? "items-center" : "justify-start"} 
        flex gap-3 flex-col font-bold
        `}>
            <span className='text-primary-600 text-[16px]'>
                {shortTitle}
            </span>
            <h2 className='text-white text-2xl max-sm:text-center'>
                {sectionTitle}
            </h2>
        </div>
    )
}

export { SectionTitle }