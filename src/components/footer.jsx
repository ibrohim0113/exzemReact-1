import React from 'react'
import "../index.css"
import log1 from "../images/Group 928.svg"
import log2 from "../images/Group 982.svg"

const Footer = () => {
    return (
        <div style={{
            backgroundImage: `url(${log1})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "100px",
            marginTop: "50px"
        }}
            className='flex justify-center items-center xl:gap-[200px] gap-[64px]'>
            <img src={log2} alt="" />
            <div className='hidden md:block'>
            <div className='flex justify-center items-center xl:gap-[56px] gap-[26px]'>
                <h1 className='font-medium text-[14px] text-white'>Кто мы?</h1>
                <h1 className='font-medium text-[14px] text-white'>Услуги</h1>
                <h1 className='font-medium text-[14px] text-white'>Акселератор</h1>
                <h1 className='font-medium text-[14px] text-white'>Новости</h1>
            </div>
            </div>
            <div>
                <p className='text-white text-[10px] w-[131px]'>Dubai, Single Business Tower 1503, Business Bay</p>
                <a href="">  <p className=' text-[10px] text-white'>Sales@innoma.vc</p></a>
            </div>
        </div>
    )
}

export default Footer
