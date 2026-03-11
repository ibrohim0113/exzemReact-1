import React from 'react'
import "../index.css"
import log1 from "../images/иллюстрация-вектора-карты-в-регионе-mena-eps-167723480 1.svg"
import log2 from "../images/434ba4f5a20d0c361d4ae733771006a7 1.svg"
import log3 from "../images/Снимок экрана 2022-11-15 в 1.13 1.svg"
const Card = () => {
    return (
        <div className='mb-[100px]'>
            <p className='text-[24px] font-bold text-[#1178B2] text-center md:text-[32px] xl:text-[36px] xl:text-start xl:pl-[150px] pt-[100px]'>Мероприятия и события</p>
            <div className='flex flex-wrap justify-center gap-[20px]'>
                <div className='md:w-[229px] xl:w-[392px]  w-[309px] mt-[20px] shadow-[0px_0px_30px_0px_#00000017] rounded-[10px]'>
                    <img className='xl:w-[392px]  w-[309px] md:w-[229px] ' src={log1} alt="" />
                    <div className='xl:pl-[30px]  md:pl-[20px]     pl-[30px] pt-[20px]'>
                        <p className='xl:text-[20px] md:text-[14px] text-[12px] font-semibold'>Новый отчет по MENA</p>
                        <p className='xl:text-[16px] md:text-[12px] text-[10px] pt-[20px]'>Аналитический отчет по рынкам</p>
                        <p className='xl:text-[16px] md:text-[12px] text-[10px] pt-[10px]'>Ближнего Востока (инвесторы,</p>
                        <p className='xl:text-[16px] md:text-[12px] text-[10px] pt-[10px]'>объем раундов, ТОП сферы)</p>
                        <p className='xl:text-[16px] md:text-[12px] text-[10px] pt-[20px] pb-[20px]'>22.11.2022</p>
                    </div>
                </div>
                <div className='md:w-[229px] xl:w-[392px]  w-[309px] mt-[20px] shadow-[0px_0px_30px_0px_#00000017] rounded-[10px]'>
                    <img className='xl:w-[392px]  w-[309px] md:w-[229px] ' src={log2} alt="" />
                    <div className='xl:pl-[30px]  md:pl-[20px]     pl-[30px] pt-[20px]'>
                        <p className='xl:text-[20px] md:text-[14px] text-[12px] font-semibold'>Новый отчет по MENA</p>
                        <p className='xl:text-[16px] md:text-[12px] text-[10px] pt-[20px]'>Аналитический отчет по рынкам</p>
                        <p className='xl:text-[16px] md:text-[12px] text-[10px] pt-[10px]'>Ближнего Востока (инвесторы,</p>
                        <p className='xl:text-[16px] md:text-[12px] text-[10px] pt-[10px]'>объем раундов, ТОП сферы)</p>
                        <p className='xl:text-[16px] md:text-[12px] text-[10px] pt-[20px] pb-[20px]'>22.11.2022</p>
                    </div>
                </div>
                <div className='md:w-[229px] xl:w-[392px]  w-[309px] mt-[20px] shadow-[0px_0px_30px_0px_#00000017] rounded-[10px]'>
                    <img className='xl:w-[392px]  w-[309px] md:w-[229px] ' src={log3} alt="" />
                    <div className='xl:pl-[30px]  md:pl-[20px]     pl-[30px] pt-[20px]'>
                        <p className='xl:text-[20px] md:text-[14px] text-[12px] font-semibold'>Новый отчет по MENA</p>
                        <p className='xl:text-[16px] md:text-[12px] text-[10px] pt-[20px]'>Аналитический отчет по рынкам</p>
                        <p className='xl:text-[16px] md:text-[12px] text-[10px] pt-[10px]'>Ближнего Востока (инвесторы,</p>
                        <p className='xl:text-[16px] md:text-[12px] text-[10px] pt-[10px]'>объем раундов, ТОП сферы)</p>
                        <p className='xl:text-[16px] md:text-[12px] text-[10px] pt-[20px] pb-[20px]'>22.11.2022</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Card
