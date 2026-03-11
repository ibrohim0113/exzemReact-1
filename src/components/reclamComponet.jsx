import React from 'react'
import "../index.css"
import log1 from "../images/Снимок экрана 2022-09-08 в 1.50.svg"
import log2 from "../images/Dealroom 1.svg"
import log3 from "../images/Снимок экрана 2022-11-19 в 7.52.svg"
import log4 from "../images/Снимок экрана 2022-07-01 в 5.07 1 (2).svg"
import log5 from "../images/png-clipart-in5-tech-entrepreneurship-tecom-group-startup-company-technology-others-miscellaneous-text-removebg-preview 1.svg"
import log6 from "../images/Снимок экрана 2022-07-01 в 5.09 1.svg"
import log7 from "../images/Снимок экрана 2022-11-19 в 7.54.svg"
import log8 from "../images/header-logo 1.svg"


const ReclamComponet = () => {
    return (
        <div>
            <p className=' text-[24px] font-bold text-[#1178B2] text-center md:text-[32px] xl:text-[36px] xl:text-start xl:pl-[250px] pt-[100px]'>Наши партнеры</p>
            <div className=' mt-[40px] flex justify-center text-center'>
                <div>
                    <div className='md:ml-[155px] xl:ml-[260px] xl:mr-[150px] ml-[30px] gap-[11px] flex flex-wrap text-center'>
                        <div className='items-center  md:w-[236px] md:h-[82px]  w-[154px] h-[53px] flex justify-center shadow-[0px_0px_30px_0px_#00000017] rounded-[10px]'>
                            <img className='md:w-[124px] md:h-[25px] xl:w-[151px] xl:h-[30px]' src={log1} alt="" />
                        </div>
                        <div className='items-center  md:w-[236px] md:h-[82px]  w-[154px] h-[53px] flex justify-center shadow-[0px_0px_30px_0px_#00000017] rounded-[10px]'>
                            <img className='xl:w-[144px] xl:h-[33px] md:w-[118px] md:h-[27px] ' src={log2} alt="" />
                        </div>
                        <div className='items-center  md:w-[236px] md:h-[82px]  w-[154px] h-[53px] flex justify-center shadow-[0px_0px_30px_0px_#00000017] rounded-[10px]'>
                            <img className='md:w-[164px] md:h-[70px] xl:w-[200px] xl:h-[85px]' src={log3} alt="" />
                        </div>
                        <div className='items-center  md:w-[236px] md:h-[82px]  w-[154px] h-[53px] flex justify-center shadow-[0px_0px_30px_0px_#00000017] rounded-[10px]'>
                            <img className='xl:w-[104px] xl:h-[49px] md:w-[85px] md:h-[40px]' src={log4} alt="" />
                        </div>
                        <div className='items-center  md:w-[236px] md:h-[82px]  w-[154px] h-[53px] flex justify-center shadow-[0px_0px_30px_0px_#00000017] rounded-[10px]'>
                            <img className='md:w-[55px] md:h-[78px] xl:w-[68px] xl:h-[96px]' src={log5} alt="" />
                        </div>
                        <div className='items-center  md:w-[236px] md:h-[82px]  w-[154px] h-[53px] flex justify-center shadow-[0px_0px_30px_0px_#00000017] rounded-[10px]'>
                            <img className='md:w-[51px] md:h-[48px] xl:w-[63px] xl:h-[59px]' src={log6} alt="" />
                        </div>
                        <div className='items-center  md:w-[236px] md:h-[82px]  w-[154px] h-[53px] flex justify-center shadow-[0px_0px_30px_0px_#00000017] rounded-[10px]'>
                            <img className='md:w-[186px] md:h-[34px] xl:w-[226px] xl:h-[42px]' src={log7} alt="" />
                        </div>
                        <div className='items-center  md:w-[236px] md:h-[82px]  w-[154px] h-[53px] flex justify-center shadow-[0px_0px_30px_0px_#00000017] rounded-[10px]'>
                            <img className='md:w-[127px] md:h-[34px] xl:w-[155px] xl:h-[42px]' src={log8} alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ReclamComponet
