import React from 'react'
import { SectionTitle } from '../../common/SectionTitle'
import { DescCard } from '../../common/cards/DescCard'
import { FilledButton } from '../../common/buttons/FilledButton'
import { Agreement02Icon } from '@hugeicons/core-free-icons'
import aboutMeImg from '../../../assets/img/aboutMe.png';
import aboutMeBadgeImg from '../../../assets/img/aboutMeBadge.png';

const AboutMeSection = ({id=""}) => {
    return (
        <div id={id} className='flex flex-col lg:flex-row px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 gap-15 items-center lg:justify-between'>
            <div className='flex flex-col gap-3 w-full lg:w-[60%]'>
                <SectionTitle
                    direction='right'
                    shortTitle={"من کی هستم ؟"}
                    sectionTitle={"توسعه‌دهنده فرانت‌اند و طراح UI/UX "}
                />

                <div className='flex flex-col gap-5'>
                    <p className='text-[20px] text-neautral-400'>طراح اصولی رابط کاربری سایت مثل کشیدن  Wireframe، مستند سازی Design System، ساخت DesignToken  و ساخت کامپوننت  های قابل استفاده مجدد از جمله مهارت های من است.</p>

                    <DescCard
                        title='+5 پروژه بازاری حرفه ای'
                        desc='لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای'
                    />

                    <DescCard
                        title='+2 سال تجربه کاری موفق'
                        desc='لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای'
                    />

                    <FilledButton
                        size='lg'
                        title={"همکاری با من"}
                        rightIcon={Agreement02Icon}
                        style='primary'
                        customeStyle={'w-fit max-sm:w-full'}
                    />
                </div>
            </div>

            <div className='w-full sm:w-[75%] max-sm:h-fit lg:w-109.75 h-142.5 relative'>
                <img src={aboutMeImg} alt="" className='w-full h-full max-sm:h-118.25' />

                {/* badge */}
                <div
                    className="w-27 h-27.5 bg-cover bg-center box-border
                     flex justify-center items-center flex-col top-8 left-15
                      text-secondary-400 text-center absolute"
                    style={{ backgroundImage: `url(${aboutMeBadgeImg})`, }}
                >
                    <span>+2 سال</span>
                    <span>تجربه کاری</span>
                </div>
                {/* badge end */}
            </div>
        </div>
    )
}

export { AboutMeSection }