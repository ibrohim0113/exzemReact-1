import React from 'react'
import "../index.css"
import log1 from "../images/Снимок экрана 2022-11-14 в 5.45 1.svg"

const WhearMe = () => {
    return (
        <div className='mb-[100px]'>
            <p className='text-[24px] font-bold text-[#1178B2] text-center md:text-[32px] xl:text-[36px] xl:text-start xl:pl-[210px] pt-[100px]'>Кто мы?</p>
            <div className='flex flex-wrap justify-center items-center '>
                <img className='xl:w-[585px] xl:h-[459px] w-[266px] h-[208px] md:w-[345px] md:h-[270px] mt-[20px]' src={log1} alt="" />
                <div>
                    <h1 className=' w-[322px] xl:hidden text-center text-[14px] font-light leading-[30px] font-extralight pt-[20px] md:w-[630px] md:text-[18px] '><span className='text-[#1178B2]  '> Иннома </span>-  международное аналитическое агентство направленное на помощь стартапам в  в поиске инвесторов, партнеров в регионах Ближнего Востока и Юго-Восточной Азии
                        Нашей командой пройдено более 20 акселераторов, бизнес инкубаторов и мы знаем как сделать продукт эффективным для вас</h1>
                    <div className='hidden xl:block'>
                        <div className='w-[565px]'>
                            <p className='font-extralight text-[20px]'> <span className='font-bold text-[#1178B2]'> INNOMA.VC </span> -  Международное аналитическое агентство по запуску IT бизнеса на локальных рынках регионов Азии, Ближнего Востока, Латинской Америки, Африки.</p>
                            <p className='font-extralight text-[20px] pt-[70px]'>Наша команда состоит из профессионалов своего дела и основной нашей целью является помощь IT компаниям получить необходимые знания и пакеты документов, чтобы успешно запустить свой продукт на международных рынках. </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default WhearMe
