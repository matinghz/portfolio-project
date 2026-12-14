import { HugeiconsIcon } from '@hugeicons/react'
import React from 'react'

const SocialIcon = ({ title, iconName }) => {
  return (
    <li className='
    flex px-5 justify-center items-center bg-neautral-800
     border border-neautral-400 rounded-full gap-3 text-[16px]
      font-bold h-15 hover:border-secondary-400
       hover:shadow-secondary-400 hover:text-secondary-400
       hover:shadow-[0_0_6px_0_var(--color-secondary-400)] whitespace-nowrap
       transition cursor-pointer text-white w-full sm:w-[47%] md:w-fit
       last:w-full md:last:w-fit'>
      {title}
      <HugeiconsIcon icon={iconName} size={24} />
    </li>
  )
}

export { SocialIcon }