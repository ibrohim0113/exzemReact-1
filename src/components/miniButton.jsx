import React from 'react'
import "../index.css"
import log1 from "../images/Rectangle 1992.svg"
const MiniButton = () => {
    return (
        <div style={{
            backgroundImage: ` linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${log1})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            paddingTop: "120px",
            height: "540px",
            marginTop: "100px",
            marginBlock:"100px"
        }}>
            <div className=' flex justify-center'>
                <h1 className='w-[309px] md:w-[639px] md:text-[32px]  text-center text-white font-bold text-[24px] xl:w-[717px]'>Мы создаем международное сообщество экспертов и партнеров</h1>
            </div>
            <div className='flex justify-center pt-[30px]'>
                <p className='text-[12px] text-white text-center w-[309px] md:w-[604px] md:text-[16px]  '>Если вы или ваш бизнес может быть полезен IT  командам при выходе на международные рынки,  приглашем вас стать нашим партнером</p>
            </div>
            <div className='flex justify-center mt-[32px]'>
                <button className='w-[320px] h-[55px] bg-[linear-gradient(276.41deg,#016CA8_-7%,#61B5E4_77.16%)] rounded-[5px] text-white font-semibold text-[16px] md:text-[18px]' >Стать партнером</button>
            </div>
        </div>
    )
}

export default MiniButton
