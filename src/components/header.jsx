import "./header.css"
import logo from "../assets/logo.svg"
import geo from "../assets/geo.svg"
import Button from "./button/button"
import { useState } from "react"
import Burger from './BurgerMenu/burger'
import Record from '../components/RecordModal/record'

function Header(){
    const [menuOpen, setMenuOpen] = useState(false)
    const [recordOpen, setRecordOpen]=useState(false)
    return(
        <>
        <header className="header">
            <div className="header_cont">
                <a href='/'>
                <img  className="logo" src={logo} alt="логотип"/></a>
                <div className="navigation">
                    <a  href="/Top_Academy/about.html"className="nav-link">О нас</a>
                    <a href="#" className="nav-link">Направления</a>
                    <a href="/Top_Academy/events.html" className="nav-link">Мероприятия</a>
                </div>
                <div className="geo_cont">
                    <img className="geo" src={geo} alt="иконка геолокации"/>
                    <a href="#" className="nav-link">Нижний Новогород</a>
                </div>
                <div className="buton_cont">
                    <Button className="secondary" back="#fff" color="#111">+7 (831) 281-85-99</Button>
                    <Button className="primary" back="#D91344" color="#fff"  onClick={()=>setRecordOpen(true)}
                    >Записаться</Button>
                </div>
                <button className="burger" onClick={() => setMenuOpen(true)}>
                    <div className="burger-line"></div>
                    <div className="burger-line"></div>
                    <div className="burger-line"></div>
                </button>
            </div>
        </header>
        <Record
            btntext='Записаться'
            recordtitle='Поможем в выборе курса'
            isOpen={recordOpen}
            onClose={() => setRecordOpen(false)}
        />
        <Burger
                isOpen={menuOpen}
                onClose={() => setMenuOpen(false)}
            />
        </>
    )
}

export default Header