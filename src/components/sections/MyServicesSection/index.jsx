import React from 'react'
import { SectionTitle } from '../../common/SectionTitle'
import { ServiceCard } from '../../common/cards/ServiceCard'
import { CanvasIcon, ChartRadarIcon, CheckListIcon, PencilEdit02Icon, WebDesign01Icon } from '@hugeicons/core-free-icons'
import { SkillCard } from '../../common/cards/SkillCard'

const MyServicesSection = ({id=""}) => {
  return (
    <div id={id} className='flex flex-col px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 gap-15'>
      <SectionTitle
        shortTitle={"طراحی سفارشی"}
        sectionTitle={"خلق محصولات منحصر به‌ فرد ، متناسب با نیاز های شما"}
      />

      {/* ServiceCard holder */}
      <div className='flex flex-col sm:flex-row max-lg:flex-wrap gap-6 lg:flex-row '>
        <ServiceCard
          iconName={CanvasIcon}
          title={"طراحی UX استراتژیک"}
          desc={"با درک عمیق نیازهای شما و کاربران، مسیرهای کاربری بهینه و وایرفریم‌های دقیقی طراحی می‌کنم تا محصول شما به اهداف تجاری‌اش دست یابد."}
        />

        <ServiceCard
          iconName={WebDesign01Icon}
          title={"طراحی UI چشم‌نواز"}
          desc={"رابط‌های کاربری زیبا، مدرن و کاربردی خلق می‌کنم که با هویت بصری برند شما همسو هستند و تجربه‌ای دلپذیر برای کاربران ایجاد می‌کنند."}
        />

        <ServiceCard
          iconName={CheckListIcon}
          title={"ساخت دیزاین سیستم"}
          desc={"ساخت یک سیستم منسجم از کامپوننت‌های قابل‌استفاده‌مجدد برای حفظ یکپارچگی و سرعت در طراحی و توسعه."}
        />

        <ServiceCard
          iconName={PencilEdit02Icon}
          title={"بازطراحی و بهینه‌سازی"}
          desc={"محصولات دیجیتال فعلی را تحلیل و بهینه‌سازی می‌کنم تا تجربه کاربری بهبود یافته، نقاط ضعف برطرف شوند و به اهداف کسب‌وکار شما نزدیک‌تر شوید."}
        />
      </div>
      {/* ServiceCard holder end */}
    </div>
  )
}

export { MyServicesSection }