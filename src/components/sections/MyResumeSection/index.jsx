import { HistoryCard } from '../../common/cards/HistoryCard'
import WorkIcon from '@hugeicons/core-free-icons/WorkIcon'
import { SectionTitle } from '../../common/SectionTitle'
import Mortarboard02Icon from '@hugeicons/core-free-icons/Mortarboard02Icon'
import LicenseIcon from '@hugeicons/core-free-icons/LicenseIcon'

const MyResumeSection = ({id=""}) => {
    return (
        <div id={id} className='flex flex-col px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 gap-15'>
            <SectionTitle
                shortTitle={"رزومه من"}
                sectionTitle={"نگاهی به تجربه‌های حرفه‌ای، دانش آکادمیک و مدارک معتبرم"}
            />

            <div className='flex flex-col max-lg:flex-row max-lg:flex-wrap lg:flex-row gap-7 lg:gap-3.5 xl:gap-7'>
                <HistoryCard
                    cardTitle={"سابقه شغلی"}
                    iconName={WorkIcon}
                    title1='توسعه دهنده Front-End'
                    place1='مبین فراگستر نیکو'
                    startDate1='فروردین 1403'
                    endDate1='شهریور 1403'
                    desc1='طراحی رابط کاربری خلاقانه و ریسپانسیو صفحات متعدد'

                    title2='طراح UI-UX'
                    place2='آکادمی بحر'
                    startDate2='تیر 1403'
                    endDate2='مرداد 1404'
                    desc2='طراحی رابط کاربری صفحات وبسایت آموزش برنامه نویسی به همراه داشبورد مدیریتی'
                />

                <HistoryCard
                    cardTitle={"سابقه تحصیلی"}
                    iconName={Mortarboard02Icon}
                    title1='کارشناسی مهندسی نرم افزار'
                    place1='دانشگاه آزاد اسلامی بابل'
                    startDate1='مهر 1402'
                    endDate1='آذر 1404'
                    desc1='معدل 17.50'

                    title2='کاردانی مهندسی نرم افزار'
                    place2='دانشگاه امام صادق بابل'
                    startDate2='مهر 1400'
                    endDate2='شهریور 1402'
                    desc2='معدل 18.86'
                />

                <HistoryCard
                    cardTitle={"مدارک و مجوز ها"}
                    iconName={LicenseIcon}
                    title1='Web Design Fundamentals Html 5, Css 3'
                    place1='سازمان آموزش فنی و حرفه ای'
                    startDate1='تیر 1404'
                    endDate1='شهریور 1404'
                    desc1='یادگیری تگ های HTML و استایل دهی Css'
                />
            </div>
        </div>
    )
}

export { MyResumeSection }