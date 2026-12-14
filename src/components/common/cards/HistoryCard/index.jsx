import { HistoryCardDetail } from './HistoryCardDetail'
import { HugeiconsIcon } from '@hugeicons/react'

const HistoryCard = ({
    iconName,
    cardTitle = "عنوان کارت",
    title1 = "عنوان 1",
    place1 = "مکان 1",
    startDate1 = "تاریخ شروع 1",
    endDate1 = "تاریخ پایان 1",
    desc1 = "توضیحات 1",
    title2 = "عنوان 2",
    place2 = "مکان 2",
    startDate2 = "تاریخ شروع 2",
    endDate2 = "تاریخ پایان 2",
    desc2 = "توضیحات 2",

}) => {
    return (
        <div className='flex flex-col gap-4 bg-neutral-800 border
         border-neutral-600 rounded-4xl py-5 px-7 
         w-full sm:w-[47.5%] lg:w-[33%] '>
            <div className='flex items-center gap-3 text-white'>
                <HugeiconsIcon icon={iconName} size={24} />
                <span className='font-bold text-[20px]'>{cardTitle}</span>
            </div>

            <div className='flex gap-4'>
                <div className='rounded-full size-3.25 bg-primary-600 mt-2'></div>

                <HistoryCardDetail
                    title={title1}
                    place={place1}
                    startDate={startDate1}
                    endDate={endDate1}
                    desc={desc1}
                />
            </div>

            <div className='flex gap-4'>
                <div className='rounded-full size-3.25 bg-primary-600 mt-2'></div>

                <HistoryCardDetail
                    title={title2}
                    place={place2}
                    startDate={startDate2}
                    endDate={endDate2}
                    desc={desc2}
                />
            </div>
        </div>
    )
}

export { HistoryCard }