import { CardTag } from '../../CardTag'
import { FilledButton } from '../../buttons/FilledButton'
import { ArrowLeft01Icon } from '@hugeicons/core-free-icons'

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-cards';

// import required modules
import { EffectCards } from 'swiper/modules';

const ProductCard = ({
    imgSrc1 = '',
    imgSrc2 = '',
    imgSrc3 = '',
    title = 'عنوان',
    tag1 = 'تگ 1',
    tag2 = 'تگ 2',
    tag3 = 'تگ 3',
    linkValue = '#'
}) => {
    return (
        <div className='flex flex-col gap-3 w-full md:w-[47.7%] lg:w-[32%] xl:w-[31%]'>
            <div className='h-77.75 w-full rounded-[48px] bg-neautral-800 relative p-4'>
                <Swiper
                    effect={'cards'}
                    grabCursor={true}
                    modules={[EffectCards]}
                    className="mySwiper"
                >
                    <SwiperSlide><img src={imgSrc1} alt="" className='w-full h-full' /></SwiperSlide>
                    <SwiperSlide><img src={imgSrc2} alt="" className='w-full h-full' /></SwiperSlide>
                    <SwiperSlide><img src={imgSrc3} alt="" className='w-full h-full' /></SwiperSlide>
                </Swiper>
            </div>

            <p className='text-white text-[20px] font-bold truncate max-sm:text-center'>{title}</p>

            <div className='flex justify-between max-sm:flex-col max-sm:gap-2 max-sm:px-4'>
                <ul className='flex gap-2 max-sm:w-full max-sm:justify-center'>
                    <CardTag title={tag1} />
                    <CardTag title={tag2} />
                    <CardTag title={tag3} />
                </ul>

                <FilledButton
                    title={'مشاهده پروژه'}
                    leftIcon={ArrowLeft01Icon}
                    style='outline'
                    size='sm'
                    isLink="true"
                    linkValue={linkValue}
                />
            </div>
        </div>
    )
}

export { ProductCard }