import React from 'react'
import "../index.css"
import log1 from "../images/startup 3.svg"

const MiniInfo = () => {
    return (
        <div style={{
            backgroundImage: ` linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.7)), url(${log1})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "600px",
            paddingTop: "30px"
        }}>
            <div className='text-white md:w-[590px] xl:w-[1100px] text-center m-auto mt-[90px]  font-bold xl:text-[40px] md:text-[36px]'>
                Научитесь исследовать иностранные рынки
                и откройте новые возможности для своего бизнеса
            </div>
            <div className='flex justify-center mt-[30px] md:mt-[10px]'>
                <p className='w-[491px] md:text-[16px] xl:text-[20px] pt-[10px] font-medium text-white text-center'>Наша команда поможет вам изучить рынки Ближнего Востока, Азии, Латинской Америки и Африки</p>
            </div>
            <div className='flex justify-center mt-[100px] md:mt-[25px]'>
                <button className=" w-[277px] h-[55px] text-[16px] md:w-[341px] md:h-[80px] rounded-[10px] text-white md:text-[20px] font-semibold bg-[linear-gradient(276.41deg,#016CA8_-7%,#61B5E4_77.16%)]">Получить консультацию</button>
            </div>
        </div>
    )
}

export default MiniInfo
