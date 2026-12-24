import './burger.css'
import logo from '../../assets/logo.svg'
import close from '../../assets/close.svg'
import Button from '../button/button'
import Record from '../RecordModal/record'
import { useState } from "react"

function Burger({isOpen,onClose}){
    const [recordOpen, setRecordOpen]=useState(false)
    return(
        <>
         <div
            className={`overlay ${isOpen ? "active" : ""}`}
            onClick={onClose}
        >
            <div
                className={`container ${isOpen ? "active" : ""}`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className='head'>
                <a href='/'>
                    <img  className="logo" src={logo} alt="логотип"/></a>
                <button className="close-btn" onClick={onClose}>
                    <img className='close' src={close} alt='закрыть'/>
                </button>
                </div>
                <div className="navigation-b">
                    <a href="/Top_Academy/about.html" className="nav-link">О нас</a>
                    <a href="#" className="nav-link">Направления</a>
                    <a href="/Top_Academy/events.html" className="nav-link">Мероприятия</a>
                </div>
                <div className="buton_cont-b">
                    <Button className="secondary" back="#fff" color="#111">+7 (831) 281-85-99</Button>
                    <Button className="primary" back="#D91344" color="#fff" onClick={()=>setRecordOpen(true)}>Записаться</Button>
                </div>
            </div>
        </div>
        <Record
            btntext='Записаться'
            recordtitle='Поможем в выборе курса'
            isOpen={recordOpen}
            onClose={() => setRecordOpen(false)}
        />
        </>
    )
}

export default Burger