import React from 'react'
import { SkillCard } from '../../common/cards/SkillCard'
import { SectionTitle } from '../../common/SectionTitle'
import Postman from "../../../assets/img/mySkills/postman.png";
import tailwindCss from "../../../assets/img/mySkills/tailwind.png";
import Reactimg from "../../../assets/img/mySkills/react.png";
import Cssimg from "../../../assets/img/mySkills/css.png";
import Htmlimg from "../../../assets/img/mySkills/html.png";
import AdobeIllustrator from "../../../assets/img/mySkills/ai.png";
import Figma from "../../../assets/img/mySkills/figma.png";
import { DescCard } from '../../common/cards/DescCard';


const MySkillsSection = ({id=""}) => {
    return (
        <div id={id} className='flex flex-col px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 gap-15'>
            <SectionTitle
                shortTitle={"تخصص‌ های من"}
                sectionTitle={"مهارت‌ های کلیدی من برای ساختن تجربه‌ های موفق"}
            />

            {/* SkillCard holder */}
            <div className='flex max-sm:gap-3 max-lg:flex-wrap gap-6 relative h-fit lg:h-75 overflow-y-hidden'>
                <SkillCard imgSrc={Postman} percent={"77"} title={"Postman"} />
                <SkillCard reverse imgSrc={tailwindCss} percent={"58"} title={"Tailwind Css"} />
                <SkillCard imgSrc={Reactimg} percent={"28"} title={"React"} />
                <SkillCard reverse imgSrc={Cssimg} percent={"85"} title={"Css"} />
                <SkillCard imgSrc={Htmlimg} percent={"90"} title={"Html"} />
                <SkillCard reverse imgSrc={AdobeIllustrator} percent={"30"} title={"Adobe Illustrator"} />
                <SkillCard imgSrc={Figma} percent={"70"} title={"Figma"} />
            </div>
            {/* SkillCard holder end */}

        </div>
    )
}

export { MySkillsSection }