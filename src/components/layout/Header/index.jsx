import { NavbarItem } from '../../common/NavbarItem'
import logo from '../../../assets/img/headerImgMini.jpg';
import { FilledButton } from '../../common/buttons/FilledButton';
import { FigmaIcon, File01Icon, HelpCircleIcon, HoldPhoneIcon, UserCircleIcon } from '@hugeicons/core-free-icons'

const Header = () => {
    return (
        <div className='flex rounded-full bg-neautral-800 border
         border-neautral-600 p-2 lg:w-full justify-between items-center
         fixed bottom-0 z-50 md:static w-[95%] md:w-full right-[2.5%]'>
            <div className='lg:flex gap-3 hidden'>
                <img className='size-13 rounded-full' src={logo} alt="" />
                <div className='flex flex-col justify-between'>
                    <span className='text-white text-[16px]'>متین قربانزاده</span>
                    <span className='text-neutral-500 font-bold text-[12px]'>طراح UI-UX</span>
                </div>
            </div>

            <ul className='flex gap-5 justify-between max-lg:w-full'>
                <NavbarItem iconName={UserCircleIcon} title={"درباره من"} />
                <NavbarItem iconName={File01Icon} title={"رزومه"} />
                <NavbarItem iconName={FigmaIcon} title={"پروژه ها"} />
                <NavbarItem iconName={HelpCircleIcon} title={"پرسش های متداول"} />
                <NavbarItem iconName={HoldPhoneIcon} title={"ارتباط با من"} />
            </ul>

            <FilledButton title={"درخواست پروژه"} style='primary' size='md' customeStyle={"max-lg:hidden"} />

        </div>
    )
}

export { Header }