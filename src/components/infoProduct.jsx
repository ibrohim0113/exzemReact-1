import React from 'react'
import "../index.css"
import log1 from "../images/Group 745.svg"
import log2 from "../images/rocket 1.svg"
const InfoProduct = () => {
    return (
        <div className='mb-[100px]'>
            <p className='xl:text-start xl:pl-[100px] text-[24px] font-bold text-[#1178B2] pt-[100px] text-center'>Наши услуги</p>
            <div className='xl:justify-center xl:flex xl:items-center'>
                <div className='pl-[26px] pr-[25px] md:pl-[103px] md:pr-[103px]'>
                    <p className='xl:text-start  font-semibold text-[#1178B2] text-center pt-[20px] md:text-[18px]'>Аналитические исследования</p>
                    <p className='xl:text-start pt-[10px] font-light text-[14px] text-center md:text-[16px] xl:w-[674px]'>Одним из наших ключевых направлений является анализ технологических трендов на международных рынках.
                        Мы проводим анализ на основе публичных исследований McKinsey, BCG, PWC, Deloitte, Accenture, BCG, EY,  Crunchbase, Dealroom, F6S, PitchBook а также агрегируем и анализируем данные из открытых международных источников патенты, медиа, научные публикации</p>
                    <div className='xl:justify-start flex justify-center mt-[20px]'>
                        <button className='font-semibold text-white md:w-[326px] md:h-[70px] md:text-[18px] rounded-[10px] md:rounded-[10px] w-[320px] h-[55px] bg-[#07AF91]'>Узнать подробнее</button>
                    </div>
                </div>
                <div className='flex justify-center'>
                    <img className='xl:w-[495px] xl:h-[319px] mt-[20px] md:w-[386px] md:h-[249px]' src={log1} alt="" />
                </div>
            </div>
            <div className=' xl:flex xl:items-center  xl:justify-center mt-[50px] md:mt-[100px] xl:flex-row-reverse flex-col-reverse'>
                <div className='pl-[26px] pr-[25px] md:pl-[103px] md:pr-[103px]'>
                    <p className='xl:text-start  font-semibold text-[#1178B2] text-center pt-[20px] md:text-[18px]'>Аналитические исследования</p>
                    <p className='xl:text-start pt-[10px] font-light text-[14px] text-center md:text-[16px] xl:w-[674px]'>Одним из наших ключевых направлений является анализ технологических трендов на международных рынках.
                        Мы проводим анализ на основе публичных исследований McKinsey, BCG, PWC, Deloitte, Accenture, BCG, EY,  Crunchbase, Dealroom, F6S, PitchBook а также агрегируем и анализируем данные из открытых международных источников патенты, медиа, научные публикации</p>
                    <div className='xl:justify-start flex justify-center mt-[20px]'>
                        <button className='font-semibold text-white md:w-[326px] md:h-[70px] md:text-[18px] rounded-[10px] md:rounded-[10px] w-[320px] h-[55px] bg-[#07AF91]'>Узнать подробнее</button>
                    </div>
                </div>
                    <div className='flex justify-center'>
                        <img className='xl:w-[495px] xl:h-[319px] mt-[20px] md:w-[386px] md:h-[249px]' src={log2} alt="" />
                    </div>
            </div>
            <div>
                <p className='font-bold text-[24px] text-[#1178B2] text-center pt-[100px] md:text-[32px]'>Для кого мы?</p>
                <div className='flex flex-wrap'>
                    <div className='px-[23px] m-auto mt-[20px] w-[320px] h-[270px] md:w-[354px] rounded-[10px] md:h-[348px] xl:w-[392px] ' style={{ boxShadow: "0px 0px 30px 0px #00000017" }}>
                        <p className='font-extrabold text-[64px] text-[#1178B280] text-center md:text-[80px]'>01</p>
                        <p className='font-semibold text-[14px] pt-[20px] text-center md:text-[20px]'>IT проекты на стадии идеи</p>
                        <p className='pt-[10px] font-extralight text-[14px] text-center xl:text-[16px]'>Для стартапов, которые планируют привлечь международные инвестиции, протестировать спрос и запустить продукт</p>
                    </div>
                    <div className='px-[23px] m-auto mt-[20px] w-[320px] h-[270px] md:w-[354px] rounded-[10px] md:h-[348px] xl:w-[392px] ' style={{ boxShadow: "0px 0px 30px 0px #00000017" }}>
                        <p className='font-extrabold text-[64px] text-[#1178B280] text-center md:text-[80px]'>02</p>
                        <p className='font-semibold text-[14px] pt-[20px] text-center md:text-[20px]'>IT проекты на стадии идеи</p>
                        <p className='pt-[10px] font-extralight text-[14px] text-center xl:text-[16px]'>Для стартапов, которые планируют привлечь международные инвестиции, протестировать спрос и запустить продукт</p>
                    </div>
                    <div className='px-[23px] m-auto mt-[20px] w-[320px] h-[270px] md:w-[354px] rounded-[10px] md:h-[348px] xl:w-[392px] ' style={{ boxShadow: "0px 0px 30px 0px #00000017" }}>
                        <p className='font-extrabold text-[64px] text-[#1178B280] text-center md:text-[80px]'>03</p>
                        <p className='font-semibold text-[14px] pt-[20px] text-center md:text-[20px]'>IT проекты на стадии идеи</p>
                        <p className='pt-[10px] font-extralight text-[14px] text-center xl:text-[16px]'>Для стартапов, которые планируют привлечь международные инвестиции, протестировать спрос и запустить продукт</p>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default InfoProduct
