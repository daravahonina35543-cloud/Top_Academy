import "./slide.css"
import Button from '../button/button'
import { useState } from "react"
import Record from '../RecordModal/record'

function Slide({img,alt,title,subtitle,btnclass, btnchild, btnback, btncolor,hasModal}){
    const [recordOpen, setRecordOpen]=useState(false)
    return(
        <>
        <div className="slide">
            <div className="slide_img">
                <img className="slide-card-img" src={img} alt={alt}/>
            </div>
            <div className="slide_info">
                <span className="slide-title">{title}</span>
                <span className="slide-subtitle"> {subtitle} </span>
                <Button className={btnclass} children={btnchild} back={btnback} color={btncolor} onClick={()=>setRecordOpen(true)} />
            </div>
        </div>
        {hasModal && (
                <Record
                    btntext="Записаться"
                    recordtitle="Записаться на курс"
                    isOpen={recordOpen}
                    onClose={() => setRecordOpen(false)}
                />
            )}
        </>

    )
}

export default Slide