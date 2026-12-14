import React from 'react'
import { Header } from '../../layout/Header'
import { AboutMeTag } from '../../common/AboutMeTag'
import { FilledButton } from '../../common/buttons/FilledButton'
import persona from '../../../assets/img/headerImg2.png';
import { TypeAnimation } from 'react-type-animation';

const HeroSection = ({id=""}) => {
  return (
    <div id='heroSection' className='w-full flex flex-col gap-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-6 pb-20 relative overflow-hidden'>
      <Header />

      <div className='flex flex-col lg:flex-row justify-between items-center gap-20'>
        {/* blue circle shade effect */}
        <div className="max-md:hidden absolute -left-56 top-40 w-186.5 h-186.5 rounded-full bg-[#1E5EFF]/50 blur-[89px] pointer-events-none" />
        {/* blue circle shade effect end */}

        {/* right side texts */}
        <div className='flex flex-col gap-5 w-full lg:w-[50%]'>
          <TypeAnimation
            sequence={[
              'سلام!',
              500,
              'سلام! متین هستم،',
              500,
              'سلام! متین هستم، طراح رابط',
              500,
              'سلام! متین هستم، طراح رابط و تجربه کاربری.',
              1000,
            ]}
            wrapper="h4"
            cursor={true}
            repeat={Infinity}
            className='text-[32px] text-white max-sm:h-24'
          />

          <h2 className='text-[40px] text-white font-bold'>متمرکز بر طراحی کامپوننت ‌محور.</h2>
          <p className='text-[20px] text-white'>با استفاده از متدولوژی اتمیک و ساختارهای کامپوننت‌محور، ایده‌ها را به محصولات دیجیتالِ استاندارد و کاربرپسند تبدیل می‌کنم.</p>

          <div className='flex max-md:flex-col max-sm:flex-col gap-5 pt-5'>
            <FilledButton style='secondary' title={"دریافت مشاوره رایگان"} size='lg' />
            <FilledButton style='outline' title={"مشاهده نمونه کارها"} size='lg' />
          </div>
        </div>
        {/* right side texts end */}

        {/* left side galss image */}
        <div className='relative pl-10 hidden lg:block'>
          <div className='size-112.5 rounded-full relative overflow-hidden'>
            {/* glass effect behind image */}
            <div className="
              absolute inset-0 rounded-4xl overflow-hidden backdrop-blur-[18px] bg-black/40 border border-white/80
              shadow-[inset_0_1px_1px_rgba(255,255,255,.25),0_15px_40px_rgba(0,0,0,.35)]"></div>
            {/* glass effect behind image end */}

            <img src={persona} className='w-full h-full rounded-full absolute inset-0 object-cover' alt="" />
          </div>

          <AboutMeTag number='5' title='مشتری راضی' customeStyle={"top-0 right-[20px]"} />
          <AboutMeTag number='1000' title='ساعت طراحی' customeStyle={"top-[100px] left-0"} reverse />
          <AboutMeTag number='10' title='پروژه حرفه ای' customeStyle={"bottom-[10px] -right-[20px]"} reverse />
          <AboutMeTag number='4' title='سال تجربه کاری' customeStyle={"-bottom-[30px] left-[60px]"} />
        </div>
        {/* left side galss image end */}
      </div>
    </div>
  )
}

export { HeroSection }