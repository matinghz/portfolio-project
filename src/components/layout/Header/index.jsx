
import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { NavbarItem } from '../../common/NavbarItem'
import logo from '../../../assets/img/headerImgMini.jpg'
import { FilledButton } from '../../common/buttons/FilledButton'

import {
    FigmaIcon,
    File01Icon,
    HelpCircleIcon,
    HoldPhoneIcon,
    UserCircleIcon
} from '@hugeicons/core-free-icons'

const Header = () => {

    // const navigate = useNavigate()
    const location = useLocation()

    const menuItems = [
        { id: 'heroSection', title: 'درباره من', icon: UserCircleIcon },
        { id: 'myResumeSection', title: 'رزومه', icon: File01Icon },
        { id: 'productsSection', title: 'پروژه ها', icon: FigmaIcon },
        { id: 'frequentlyQuestionsSection', title: 'پرسش ها', icon: HelpCircleIcon },
        { id: 'footer', title: 'ارتباط با من', icon: HoldPhoneIcon },
    ]

    // تعیین سکشن فعال
    const activeSection = location.hash.replace('#', '') || 'heroSection'

    // هماهنگی اسکرول با تغییر آدرس
    useEffect(() => {
        if (!location.hash) return

        const id = location.hash.replace('#', '')

        document.getElementById(id)?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        })

    }, [location.hash])

    return (
        <div className='flex rounded-full bg-neautral-800 border
         border-neautral-600 p-2 lg:w-full justify-between items-center
         fixed bottom-0 z-50 md:static w-[95%] md:w-full max-md:right-[2.5%] max-sm:right-[2.5%] max-md:bottom-4 overflow-hidden'>

            <div className='lg:flex gap-3 hidden'>
                <img className='size-13 rounded-full' src={logo} alt="" />

                <div className='flex flex-col justify-between'>
                    <span className='text-white text-[16px]'>متین قربانزاده</span>
                    <span className='text-neutral-500 font-bold text-[12px]'>طراح UI-UX</span>
                </div>
            </div>

            <ul className='flex gap-5 max-md:gap-0 justify-between max-lg:w-full'>
                {menuItems.map(item => (
                    <NavbarItem
                        key={item.id}
                        title={item.title}
                        iconName={item.icon}
                        isActive={activeSection === item.id}
                        linkUrl={item.id}
                    />
                ))}
            </ul>

            <FilledButton
                title={"درخواست پروژه"}
                style='primary'
                size='md'
                customeStyle={"max-lg:hidden"}
            />

        </div>
    )
}

export { Header }
