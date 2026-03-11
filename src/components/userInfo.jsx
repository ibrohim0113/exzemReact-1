import React from 'react'
import "../index.css"
import log1 from "../images/Arrow 11.svg"
import log3 from "../images/Arrow 10.svg"
import log2 from "../images/Ellipse 545.svg"
import log4 from "../images/Ellipse 546.svg"
import log5 from "../images/Ellipse 548.svg"
import log6 from "../images/Ellipse 544.svg"
const UserInfo = () => {
    let data = [
        {
            id: "1",
            img: log2,
            name: "Юрий Ким",
            about: "Проведение исследования целевой аудитории позволит сформировать Product market fit",
        },
        {
            id: "2",
            img: log4,
            name: "Эшли Абрамс",
            about: "Проведение исследования целевой аудитории позволит сформировать Product market fit",
        },
        {
            id: "3",
            img: log5,
            name: "Фатими Юсуф",
            about: "Проведение исследования целевой аудитории позволит сформировать Product market fit",
        },
        {
            id: "4",
            img: log6,
            name: "Майкл Донован",
            about: "Проведение исследования целевой аудитории позволит сформировать Product market fit",
        },
    ]
    return (
        <div className='mb-[100px]'>
            <p className='text-[24px] font-bold text-[#1178B2] text-center md:text-[32px] xl:text-[36px] xl:text-start xl:pl-[130px] pt-[100px]'>Эксперты и трекеры программы</p>
            <div className='flex items-center gap-[40px] flex gap-[20px] flex-wrap justify-center '>
                <div className='hidden xl:block'>
                    <div className=' flex justify-center items-center w-[40px] h-[40px] bg-[#2A79C2] rounded-[50%]'>
                        <img src={log1} alt="" />
                    </div>
                </div>
                {data.map((el) => {
                    return <div className='w-[254px] ml-[20px] xl:w-[230px]'>
                        <img src={el.img} />
                        <p className='text-center pt-[20px] font-semibold text-[18px]'>{el.name}</p>
                        <p className='leading-[20px] text-center xl:text-[15px] text-[10px] '>{el.about}</p>
                    </div>
                })}
                <div className='hidden xl:block'>
                    <div className='flex justify-center items-center w-[40px] h-[40px] bg-[#2A79C2] rounded-[50%]'>
                        <img src={log3} alt="" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserInfo
