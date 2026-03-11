import React from 'react'
import "../index.css"
import log1 from "../images/Group 925.svg"
const BigCard = () => {
    return (
        <div className='flex justify-center mb-[100px]'>
            <div className='w-[318px] md:w-[728px] xl:w-[1213px]   rounded-[10px] shadow-[0px_0px_30px_0px_#00000017] flex justify-center flex-wrap xl:flex-nowrap xl:flex-row-reverse items-center  '>
                <div>
                    <p className='leading-[30px]   pl-[30px] pr-[20px] pt-[30px] text-[14px] md:text-[16px] md:text-center md:pl-[75px] md:pr-[75px] xl:text-start ' >Всем привет! <br /> Меня зовут Роман. Последние 6 лет я являюсь частью
                        инновационной экосистемы СНГ, прошёл путь от проектного
                        менеджера до руководителя продукта по автоматизированному скаутингу и скорингу стартапов. За 6 лет работы я увидел множество ошибок и отсутствие ориентации акселерационных программ под запросы стартапов. Все акселераторы выполнялись ради акселераторв и выполнения КПЭ.</p>
                </div>
                <img className='md:w-[360px] md:h-[400px] xl:w-[378px] xl:h-[400px]' src={log1} alt="" />
            </div>
        </div>
    )
}

export default BigCard
