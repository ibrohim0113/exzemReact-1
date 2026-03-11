import React from 'react'
import "../index.css"
import log1 from "../images/IMG_6197 2.svg" 
import log2 from "../images/test23444 1.svg" 
import log3 from "../images/test233 1.svg" 
import log4 from "../images/Снимок экрана 2022-09-02 в 1.56 1.svg" 
import log5 from "../images/IMG_6198 2.svg" 
const Img = () => {
    return (
        <div>
            <div className='xl:ml-[145px] ml-[20px] mr-[20px] flex gap-[20px] overflow-x-auto'>
                <img src={log1} alt="" />
                <img src={log2} alt="" />
                <img src={log3} alt="" />
                <img src={log4} alt="" />
                <img src={log5} alt="" />
            </div>
        </div>
    )
}

export default Img
