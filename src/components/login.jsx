import React from 'react'
import "../index.css"
import log1 from "../images/Group 796.svg"
import log2 from "../images/Group 857.svg"
import log3 from "../images/Group 896.svg"
import log4 from "../images/Group 868.svg"
import log5 from "../images/Group 857 (1).svg"
import log6 from "../images/Group 896 (1).svg"
const Login = () => {
    return (
        <div
            style={{
                backgroundImage: `url(${log1})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                paddingTop: "30px"
            }}
            className=' xl:h-[480px] md:h-[843px] h-[750px] '>
            <div className=' flex justify-center items-center gap-[100px]'>
                <div className='hidden xl:block'>
                    <p className='pl-[30px] font-bold text-[36px] text-white'>Остались вопросы?</p>
                    <p className='pl-[30px] text-[18px] text-white pt-[15px]'>Оставьте заявку и наша команда свяжется с вами</p>
                    <div>
                        <p className='text-[20px] text-white pl-[30px] pb-[20px] pt-[100px]'>Или напишите нам:</p>
                        <img src={log2} alt="" />
                    </div>
                </div>
                <img className='hidden xl:block' src={log3} alt="" />
            </div>
            <div className='pt-[63px] hidden md:block xl:hidden'>
                <div>
                    <p className='text-center font-bold text-[32px] text-white'>Остались вопросы?</p>
                    <p className='text-white text-center pt-[30px]'>Оставьте заявку и наша команда свяжется с вами</p>
                    <div>
                        <p className='text-center text-[18px] text-white pt-[30px]'>Или напишите нам:</p>
                        <div className='flex justify-center mt-[20px]'>
                            <img className='w-[440px]' src={log2} alt="" />
                        </div>
                    </div>
                    <div className='flex justify-center'>
                        <img src={log4} alt="" />
                    </div>
                </div>
            </div>
            <div className='pt-[90px] md:hidden'>
                <div>
                    <p className='text-center text-white font-bold text-[24px] '>Остались вопросы?</p>
                    <div className='flex justify-center'>
                        <p className='w-[237px] text-white pt-[30px] text-[14px] text-center'>Оставьте заявку и наша команда свяжется с вами</p>
                    </div>
                    <p className='font-semibold text-white pt-[30px] text-center'>Или напишите нам:</p>
                </div>
                <div className='flex justify-center mt-[30px]'>
                    <img className='' src={log5} alt="" />
                </div>
                <div className='flex justify-center'>
                    <img src={log6} alt="" />
                </div>
            </div>
        </div>
    )
}

export default Login
