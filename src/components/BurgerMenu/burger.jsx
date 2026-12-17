import './burger.css'
import logo from '../../assets/logo.svg'
import close from '../../assets/close.svg'
import Button from '../button/button'


function Burger({isOpen,onClose}){
    return(
         <div
            className={`overlay ${isOpen ? "active" : ""}`}
            onClick={onClose}
        >
            <div
                className={`container ${isOpen ? "active" : ""}`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className='head'>
                <img className='logo' src={logo} alt='логотип'/>
                <button className="close-btn" onClick={onClose}>
                    <img className='close' src={close} alt='закрыть'/>
                </button>
                </div>
                <div className="navigation-b">
                    <a href="#" className="nav-link">О нас</a>
                    <a href="#" className="nav-link">Направления</a>
                    <a href="#" className="nav-link">Мероприятия</a>
                </div>
                <div className="buton_cont-b">
                    <Button className="secondary" back="#fff" color="#111">+7 (831) 281-85-99</Button>
                    <Button className="primary" back="#D91344" color="#fff">Записаться</Button>
                </div>
            </div>
        </div>
    )
}

export default Burger