import React from 'react'
import { SectionTitle } from '../../common/SectionTitle'
import { ProductCard } from '../../common/cards/ProductCard'

// images src
import abin1 from '../../../assets/img/products/abin/Landing-Fa.png';
import abin2 from '../../../assets/img/products/abin/Landing-En.png';
import abin3 from '../../../assets/img/products/abin/component.png';

import bahrAcademy1 from '../../../assets/img/products/academyBahr/Landing.png';
import bahrAcademy2 from '../../../assets/img/products/academyBahr/Register Step 1.png';
import bahrAcademy3 from '../../../assets/img/products/academyBahr/dashboard.png';

import meatShop1 from '../../../assets/img/products/frozenMeat/Landing.png';
import meatShop2 from '../../../assets/img/products/frozenMeat/Login.png';
import meatShop3 from '../../../assets/img/products/frozenMeat/component.png';

import clothesShop1 from '../../../assets/img/products/clothesShop/Landing.png';
import clothesShop2 from '../../../assets/img/products/clothesShop/Dashboard.png';
import clothesShop3 from '../../../assets/img/products/clothesShop/component.png';

import housing1 from '../../../assets/img/products/housing/Landing.png';
import housing2 from '../../../assets/img/products/housing/Login.png';
import housing3 from '../../../assets/img/products/housing/Dashboard.png';

import beautyShop1 from '../../../assets/img/products/beautyShop/Landing.png';
import beautyShop2 from '../../../assets/img/products/beautyShop/tablet.png';
import beautyShop3 from '../../../assets/img/products/beautyShop/mobile.png';



const ProductsSection = ({ id = "" }) => {
    return (
        <div id={id} className='flex flex-col px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 gap-15 overflow-x-hidden'>
            <SectionTitle
                shortTitle={"نمونه کار"}
                sectionTitle={"مجموعه ای از پروژه های خلاقانه بازاری"}
            />

            {/* productList */}
            <div className='flex flex-col md:flex-row md:flex-wrap lg:flex-row flex-wrap gap-x-7 lg:gap-x-3.5 xl:gap-x-7 gap-y-10'>
                <ProductCard
                    imgSrc1={abin1}
                    imgSrc2={abin2}
                    imgSrc3={abin3}
                    title='شرکت آب تصفیه آبین'
                    tag1='دو زبانه'
                    tag2='دیزیان سیستم'
                    tag3='ساختار اتمیک'
                    linkValue='https://www.figma.com/design/U31eDnEWmMMnXjC11q7cIm/Abin?node-id=2-192&t=nIoRKr9j0LEJkN77-1'
                />

                <ProductCard
                    imgSrc1={bahrAcademy1}
                    imgSrc2={bahrAcademy2}
                    imgSrc3={bahrAcademy3}
                    title='آکادمی آموزش برنامه نویسی بحر'
                    tag1='کامپوننت'
                    tag2='داشبورد'
                    tag3='صفحات متعدد'
                    linkValue='https://www.figma.com/design/H3gkt3NGE59ufZco3Rf3dh/Academy-Bahr?node-id=0-1&t=TwvaKz1lKdH2n14u-1'
                />

                <ProductCard
                    imgSrc1={meatShop1}
                    imgSrc2={meatShop2}
                    imgSrc3={meatShop3}
                    title='فراورده های گوشتی دامداران'
                    tag1='دیزاین سیستم'
                    tag2='ساختار اتمیک'
                    tag3='کامپوننت'
                    linkValue='https://www.figma.com/design/RSH3wzsYRLP2QNpcpgHFFG/Frozen-Meat-Shop?node-id=0-1&t=TizqElkpbWFFeieH-1'
                />

                <ProductCard
                    imgSrc1={clothesShop1}
                    imgSrc2={clothesShop2}
                    imgSrc3={clothesShop3}
                    title='فروشگاه لباس'
                    tag1='داشبورد'
                    tag2='کامپوننت'
                    tag3='ساختار اتمیک'
                    linkValue='https://www.figma.com/design/xlYqRhNKRgeBgWnQM23nMA/Clothes-Shop?node-id=174-2106&t=RDsn4kLbHzIQ6r7a-1'
                />

                <ProductCard
                    imgSrc1={housing1}
                    imgSrc2={housing2}
                    imgSrc3={housing3}
                    title='خرید و اجاره املاک ، ویلا و ...'
                    tag1='داشبورد'
                    tag2='دیزاین سیستم'
                    tag3='صفحات متعدد'
                    linkValue='https://www.figma.com/design/ukr6GOX3PSQAVlBXqAtjM3/Housing?node-id=0-1&t=uHbAVG3MP2qClHHb-1'
                />

                <ProductCard
                    imgSrc1={beautyShop1}
                    imgSrc2={beautyShop2}
                    imgSrc3={beautyShop3}
                    title='فروش لوازم آرایشی و بهداشتی'
                    tag1='ری دیزاین'
                    tag2='ریسپانسیو'
                    tag3='فروشگاهی'
                    linkValue='https://www.figma.com/design/Az4EXEXUnOCkqXDV2ITvc5/Khanoumi-ReDesign?node-id=0-1&t=4ax10zBn5Ojy7ClI-1'
                />
            </div>
            {/* productList end */}

        </div>
    )
}

export { ProductsSection }