import React from 'react'
import "../index.css"
import log1 from "../images/Group 796.svg"
import log2 from "../images/Group 816.svg"
const MiniCards = () => {
    return (
        <div  style={{
            backgroundImage: `url(${log1})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            paddingTop: "30px"
        }} className='mb-[100px] h-[700px] md:h-[1000px] xl:h-[500px]'>
            <div className='xl:hidden'>
                <div>
                    <div>
                        <div className='flex justify-center'>
                            <h1 className='pt-[80px] font-bold text-[24px] text-white w-[340px] text-center md:text-[32px] md:w-[555px]'>Попадите на радары инвесторов и партнеров</h1>
                        </div>
                        <div className='flex justify-center'>
                            <p className='text-[14px] text-white w-[330px] pt-[27px] text-center pl-[13px] md:text-[18px] md:w-[555px]'>В результате прохождения обучения мы создадим профили вашей компании на всех международных скаутинговых площадках</p>
                        </div>
                        <div className='flex justify-center mt-[33px] rounded-[5px]'>
                            <button className='w-[320px] h-[55px] bg-[#07AF91] font-semibold text-white '>Записаться в акселератор</button>
                        </div>
                    </div>
                    <div className='flex justify-center'>
                        <img className='mt-[30px] md:w-[550px]' src={log2} alt="" />
                    </div>
                </div>
            </div>
            <div className='hidden xl:block'>
                <div className='flex justify-center items-center gap-[200px]'>
                    <div>
                        <h1 className='text-[40px] font-bold text-white w-[556px]'>Попадите на радары инвесторов и партнеров</h1>
                        <p className='text-[18px] text-white w-[555px] pt-[17px]'>В результате прохождения обучения мы создадим профили вашей компании на всех международных скаутинговых площадках</p>
                        <button className='w-[325px] h-[80px] bg-[#07AF91] rounded-[10px] text-[18px] text-white mt-[20px]'>Записаться в акселератор</button>
                    </div>
                    <img className='w-[539px] ' src={log2} alt="" />
                </div>
            </div>
        </div>
    )
}

export default MiniCards
