import { SolidLine01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

const HistoryCardDetail = ({ title, place, startDate, endDate, desc }) => {
    return (
        <div className='flex flex-col gap-0.5 w-[91%]'>
            <h6 className='text-[20px] text-primary-600 truncate'>{title}</h6>

            <span className='text-[16px] text-white truncate'>{place}</span>

            <ul className='flex gap-1 text-[16px] text-neautral-400'>
                <li>{startDate}</li>
                <HugeiconsIcon icon={SolidLine01Icon} />
                <li>{endDate}</li>
            </ul>

            <p className='text-[16px] text-neautral-400 truncate'>{desc}</p>
        </div>
    )
}

export { HistoryCardDetail }