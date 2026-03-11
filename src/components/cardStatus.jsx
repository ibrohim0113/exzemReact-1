import React from 'react'
import "../index.css"
import log1 from "../images/Group 816 (1).svg"
const CardStatus = () => {
    let data = [
        {
            id: "01",
            name: "Документы по продукту",
            aboute: "Бизнес план, отчет по анализу рынка, маркетинговый план, unit экономика, список гипотез, проект MVP"
        },
        {
            id: "02",
            name: "Обратная связь от рынка",
            aboute: "Проведение исследования целевой аудитории позволит сформировать Product market fit"
        },
        {
            id: "03",
            name: "Продвижение продукта",
            aboute: "Продвижение продукта через аналитические системы партнеров"
        },
        {
            id: "04",
            name: "Подписка на отчеты",
            aboute: "Подписка на аналитические отчеты по международным рынкам высокотехнологичных сфер"
        },
        {
            id: "05",
            name: "Подписка на отчеты",
            aboute: "Подписка на аналитические отчеты по международным рынкам высокотехнологичных сфер"
        },
        {
            id: "06",
            name: "Подписка на отчеты",
            aboute: "Подписка на аналитические отчеты по международным рынкам высокотехнологичных сфер"
        },
    ]
    let dataCard = [
        {
            id: "1",
            name: "Что входит в отчет?",
            name1: "Анализ конкурентов",
            name2: "Анализ инвесторов",
            name3: "Размеры рынка (TAM,SAM,SOM)",
            name4: "Анализ запрос в сети интернет",
            name5: "Анализ СМИ",
            name6: "Демо день",
            gotovnost: "7 раб. дней",
            speac: "рус. / англ.",
            price: "$1 000",
        },
        {
            id: "2",
            name: "Что входит в услугу?",
            name1: "Анализ локальных рынков",
            name2: "Bизнес план",
            name3: "Питч презентация",
            name4: "Финансовый план ",
            name5: "Расчет юнит экономики",
            name6: "Проведение каст дева",
            gotovnost: "7 раб. дней",
            speac: "рус. / англ.",
            price: "$1 000",
        },
        {
            id: "3",
            name: "Что входит в акселератор?",
            name1: "Онлайн доступ к курсам",
            name2: "Документы для бизнеса",
            name3: "Питч презентация",
            name4: "Демо день",
            name5: "Провдижение по результатам ",
            name6: "Проведение каст дева ",
            gotovnost: "7 раб. дней",
            speac: "рус. / англ.",
            price: "$1 000",
        },
    ]
    return (
        <div className='mb-[100px]'>
            <p className='text-[24px] font-bold text-[#1178B2] text-center md:text-[32px] xl:text-[36px] xl:text-start xl:pl-[150px]'>Что вы получите в результате?</p>
            <div className='flex justify-center'>
                <div className='flex flex-wrap xl:ml-[150px] ml-[20px]  mt-[20px] gap-[10px] md:gap-[20px]'>
                    {data.map((el) => {
                        return <div key={el.id} className='xl:w-[392px] xl:h-[280px] md:w-[229px] md:h-[280px]  w-[320px] h-[204px] shadow-[0px_0px_30px_0px_#00000017] rounded-[5px] '>
                            <h1 className='text-center font-extrabold text-[48px] text-[#1178B280] pt-[10px] md:text-[64px] md:pt-[20px]  xl:text-[80px]'  >{el.id}</h1>
                            <p className='font-semibold text-[14px] text-center xl:text-[18px]'>{el.name}</p>
                            <div className='flex justify-center mt-[10px]'>
                                <p className='text-[12px] font-light  w-[214px] text-center md:text-[14px] xl:text-[15px] xl:w-[290px]'>{el.aboute}</p>
                            </div>
                        </div>
                    })}
                </div>
            </div>
            <p className='text-[24px] font-bold text-[#1178B2] text-center md:text-[32px] xl:text-[36px] xl:text-start xl:pl-[210px] pt-[100px]'>Стоимость</p>
            <div className='flex justify-center flex-wrap gap-[20px]'>
                {dataCard.map((el)=>{
                    return<div className='md:w-[354px] mt-[50px] w-[320px] rounded-[10px] pb-[20px] shadow-[0px_0px_30px_0px_#00000017]'>
                    <div className='flex justify-center pt-[20px] pb-[20px]'>
                        <img src={log1} alt="" />
                    </div>
                    <hr className='text-[#E3E3E3]' />
                    <p className='md:text-[16px] font-medium text-[14px] pl-[30px] pt-[20px]'>{el.name}</p>
                    <h1 className='text-[14px] pl-[30px] pt-[20px]'>1. {el.name1}</h1>
                    <h1 className='text-[14px] pl-[30px] pt-[20px]'>2. {el.name2}</h1>
                    <h1 className='text-[14px] pl-[30px] pt-[20px]'>3. {el.name3}</h1>
                    <h1 className='text-[14px] pl-[30px] pt-[20px]'>4. {el.name4}</h1>
                    <h1 className='text-[14px] pl-[30px] pt-[20px]'>5. {el.name5}</h1>
                    <h1 className='text-[14px] pl-[30px] pt-[20px]'>6. {el.name6}</h1>
                    <hr className='text-[#E3E3E3] mt-[20px]' />
                    <div className='ml-[30px] flex justify-between pt-[20px] mr-[30px]'>
                        <p className='text-[14px] font-medium'>Готовность</p>
                        <h1>{el.gotovnost}</h1>
                    </div>
                    <hr className='text-[#E3E3E3] mt-[20px]' />
                    <div className='ml-[30px] flex justify-between pt-[20px] mr-[30px]'>
                        <p className='text-[14px] font-medium'>Язык</p>
                        <h1>{el.speac}</h1>
                    </div>
                    <hr className='text-[#E3E3E3] mt-[20px]' />
                    <div className='ml-[30px] flex justify-between pt-[20px] mr-[30px]'>
                        <p className='text-[14px] font-medium'>Стоимость</p>
                        <h1 className='text-[#1178B2] font-bold'>{el.price}</h1>
                    </div>
                    <div className='justify-center flex mt-[30px]'>
                        <button className=' bg-[linear-gradient(276.41deg,#016CA8_-7%,#61B5E4_77.16%)] w-[260px] h-[55px] rounded-[5px] text-white font-semibold'>Оставить заявку</button>
                    </div>
                </div>
                })}
                
                

            </div>
        </div>
    )
}

export default CardStatus
