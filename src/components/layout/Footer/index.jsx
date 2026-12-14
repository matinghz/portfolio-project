import React from 'react'
import { SocialIcon } from '../../common/SocialIcon'
import { Call02Icon, DribbbleIcon, InstagramIcon, Linkedin02Icon, TelegramIcon } from '@hugeicons/core-free-icons'

const Footer = ({ id = "footer" }) => {
  return (
    <div id={id} className='px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 max-md:pb-20'>
      <ul className='flex flex-col sm:flex-row sm:flex-wrap xl:flex-row
       gap-6 xl:gap-0 p-0 md:p-4 xl:p-6 justify-between lg:justify-end xl:justify-between rounded-[40px] xl:rounded-full
        md:bg-neautral-800 border md:border-neautral-600 items-center
        bg-transparent border-transparent'>
        <SocialIcon title={"dribbble.com/matin82gh"} iconName={DribbbleIcon} />
        <li className='h-10 w-px hidden xl:block bg-neautral-400'></li>
        <SocialIcon title={"github.com/matinghz"} iconName={Linkedin02Icon} />
        <li className='h-10 w-px hidden xl:block bg-neautral-400'></li>
        <SocialIcon title={"itsmatinghz"} iconName={TelegramIcon} />
        <li className='h-10 w-px hidden xl:block bg-neautral-400'></li>
        <SocialIcon title={"creativematin"} iconName={InstagramIcon} />
        <li className='h-10 w-px hidden xl:block bg-neautral-400'></li>
        <SocialIcon title={"0996-136-0151"} iconName={Call02Icon} />
      </ul>
    </div>
  )
}

export { Footer }