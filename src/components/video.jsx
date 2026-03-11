import React from 'react'
import "../index.css"
import log1 from "../images/Group 840.svg"
const Video = () => {
    return (
        <div>
            <div className='flex justify-center'>
                <div className='xl:w-[1200px]'>
                    <h1 className='font-bold text-[24px] md:text-[32px] md:pt-[60px] pt-[100px] text-[#1178B2] xl:text-start text-center '>Об акселераторе IT бизнеса</h1>
                    <p className='xl:text-start xl:pl-[0] pl-[10px] pr-[10px] md:pl-[70px] md:pr-[70px] md:text-[16px] font-light pt-[10px] text-center text-[14px]'>Программа акселератора расчитана на 8 недель интенсивного онлайн  курса с вебинарами приглашенных экспертов по международным рынкам, разборами ваших идей и проектов </p>
                </div>
            </div>
            <div className='flex justify-center gap-[10px] flex-wrap pt-[20px] md:gap-[20px]'>
                <div className='flex items-center pl-[30px] md:pl-0 w-[320px] h-[143px] md:w-[229px] md:h-[284px] md:block shadow-[0px_0px_30px_0px_#00000017] rounded-[10px] xl:w-[392px] xl:h-[284px]' >
                    <h1 className='font-extrabold text-[75px] text-[#8BD7DC] md:text-center md:text-[98px] xl:text-[120px]'>1</h1>
                    <p className='font-medium text-[14px] pl-[31px] md:pl-[0px] md:text-[16px] md:text-center xl:text-[20px]'>Месяца <br className='hidden md:block xl:hidden' /> обучения</p>
                </div>
                <div className='flex items-center pl-[30px] md:pl-0 w-[320px] h-[143px] md:w-[229px] md:h-[284px] md:block shadow-[0px_0px_30px_0px_#00000017] rounded-[10px] xl:w-[392px] xl:h-[284px]' >
                    <h1 className='font-extrabold text-[75px] text-[#8BD7DC] md:text-center md:text-[98px] xl:text-[120px]'>2</h1>
                    <p className='font-medium text-[14px] pl-[31px] md:pl-[0px] md:text-[16px] md:text-center xl:text-[20px]'>Приглашенные  <br className='hidden md:block xl:hidden' /> эксперты</p>
                </div>
                <div className='flex items-center pl-[30px] md:pl-0 w-[320px] h-[143px] md:w-[229px] md:h-[284px] md:block shadow-[0px_0px_30px_0px_#00000017] rounded-[10px] xl:w-[392px] xl:h-[284px]' >
                    <h1 className='font-extrabold text-[75px] text-[#8BD7DC] md:text-center md:text-[98px] xl:text-[120px]'>3</h1>
                    <p className='font-medium text-[14px] pl-[31px] md:pl-[0px] md:text-[16px] md:text-center xl:text-[20px]'>Персональный  <br className='hidden md:block xl:hidden' /> менеджер</p>
                </div>
            </div>
            <div className='bg-[#0F0F0F] xl:ml-[152px] xl:mr-[152px] xl:h-[675px]  md:h-[345px] h-[200px] items-center  ml-[20px] mr-[20px] mt-[10px] mb-[100px] rounded-[5px] xl:rounded-[10px]'>
                <p className=' xl:pt-[190px] text-center text-center md:pt-[90px] pt-[30px] text-white font-semibold md:text-[18px]'>Об акселерационной программе</p>
                <div className='flex justify-center '>
                    <img className='xl:w-[114px] xl:h-[114px] mt-[30px] md:w-[90px] md:h-[90px]' src={log1} alt="" />
                </div>
            </div>
        </div>
    )
}

export default Video
