import React from 'react'
import "../index.css"
import log1 from "../images/uae-4-2048x1367 2.svg"
import log2 from "../images/Group 929.svg"


const Header = () => {
    return (
        <header className='mb-[100px]'
            style={{
                backgroundImage: ` linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${log1})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "100vh",
                paddingTop: "30px"
            }}>
            <div className='gap-[52px] md:gap-[43px] xl:gap-[300px] flex items-center justify-center'>
                <h1 className='text-[16px] md:text-[20px] xl:text-[24px] text-white'>INNOMA. <span className='text-[#00B1E9]'>  VC </span></h1>
                <div className='hidden md:block'>
                    <div className=' text-white flex xl:text-[18px] md:gap-[34px] xl:gap-[53px]' >
                        <p>Кто мы?</p>
                        <p>Услуги</p>
                        <p>Акселератор</p>
                        <p>Новости</p>
                    </div>
                </div>
                <div className='flex gap-[10px]'>
                    <button className='w-[109px] h-[46px] bg-[#07AF91] text-white rounded-[5px]'>Войти</button>
                    <img className='md:hidden' src={log2} alt="" />
                </div>
            </div>
            <div>
                <div className='flex justify-center lg:justify-start xl:pl-[90px]'>
                    <div >
                        <h1 className='xl:text-[43px] xl:w-[760px] md:w-[544px] md:text-[36px] md:pt-[300px] xl:pt-[140px] xl:text-start font-bold text-[24px] text-center text-white pt-[80px]'>Запустите <span className='bg-[#07AF91]'> технологический <br className='md:hidden' /> бизнес <br className='md:hidden' /> </span>на международных рынках</h1>
                        <p className='text-white text-center lg:text-start pt-[33px]'>Открыт набор заявок на акселератор</p>
                        <div className='flex justify-center lg:justify-start'>
                            <button className='w-[235px] h-[55px] font-semibold text-white  bg-[#016CA8] rounded-[5px] mt-[34px]' >Подать заявку</button>
                        </div>
                    </div>
                </div>
            </div>
        </header >
    )
}

export default Header
