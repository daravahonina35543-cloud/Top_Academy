import './EvBlock.css'
import Title from '../Title'
import arr from '../../assets/arrow-down.svg'
import geo from '../../assets/geo-blue.svg'
import close from '../../assets/close-blue.svg'
import dat from '../../assets/date.svg'
import tim from '../../assets/time.svg'
import img1 from '../../assets/cardd1.jpg'
import img2 from '../../assets/cardd2.jpg'

function EvBlock(){
    return(
        <div className='ev-cont'>
            <div className='ev-up'>
                <div className='ev-up-text'>
                    <Title color='#020747' >Бесплатные мероприятия</Title>
                    <span className='ev-up-text-subtitle'>в филиалах Академии в г. Нижний Новгород</span>
                </div>
                <div className='ev-up-block'>
                    <span className='ev-up-block-text'>Бесплатные открытые уроки, живые мастер-классы и презентации от лучших специалистов в IT. Для детей и взрослых</span>
                </div>
            </div>
            <div className='ev-filter'>
                <div className='ev-filter-main'>
                    <span className='ev-filter-main-text'>Все</span>
                </div>
                <div className='ev-filter-gray'>
                    <span className='ev-filter-gray-text'>Взрослым</span>
                </div>
                <div className='ev-filter-gray'>
                    <span className='ev-filter-gray-text'>Детям</span>
                </div>
                <div className='ev-filter-gray'>
                    <span className='ev-filter-gray-text'>Филлиалы</span>
                    <img src={arr} className='ev-arr'/>
                </div>
                <div className='ev-filter-gray'>
                    <img src={dat} className='ev-geo'/>
                    <span className='ev-filter-gray-text'>Даты</span>
                    <img src={arr} className='ev-arr'/>
                </div>
                <div className='ev-filter-clean'>
                    <span className='ev-filter-gray-text'>сбросить всё</span>
                    <img src={close} className='ev-arr'/>
                </div>
            </div>
            <div className='ev-cards'>
                <div className='ev-card'>
                    <div className='ev-card-text'>
                        <span className='ev-card-chislo'>
                            26
                        </span>
                        <span className='ev-card-title'>декабря 2026, сб</span>
                        <div className='ev-data'>
                            <img className='ev-time' src={tim}/>
                            <span className='ev-time-text'>12:00</span>
                        </div>
                    </div>
                    <div className='ev-card-main'>
                        <img src={img1} className='ev-card-main-img'/>
                        <div className='ev-card-main-info'>
                            <div className='ev-main-info-prim'>
                                <span className='ev-main-info-text'>7-14 лет</span>
                            </div>
                            <div className='ev-main-info-sec'>
                                <span className='ev-main-info-text'>Мастер-класс</span>
                            </div>
                        </div>
                        <span className='ev-very-title'>Мастер-класс "Новогодний стикерпак"</span>
                        <div className='ev-card-geo'>
                            <img src={geo} className='ev-card-geo-img'></img>
                            <span className='ev-card-geo-text'>м. Горьковская, ул. Пискунова, д. 59</span>
                        </div>
                    </div>
                    
                </div>
                <div className='ev-card'>
                    <div className='ev-card-text'>
                        <span className='ev-card-chislo'>
                            26
                        </span>
                        <span className='ev-card-title'>декабря 2026, сб</span>
                        <div className='ev-data'>
                            <img className='ev-time' src={tim}/>
                            <span className='ev-time-text'>12:30</span>
                        </div>
                    </div>
                    <div className='ev-card-main'>
                        <img src={img2} className='ev-card-main-img'/>
                        <div className='ev-card-main-info'>
                            <div className='ev-main-info-prim'>
                                <span className='ev-main-info-text'>7-14 лет</span>
                            </div>
                            <div className='ev-main-info-sec'>
                                <span className='ev-main-info-text'>Мастер-класс</span>
                            </div>
                        </div>
                        <span className='ev-very-title'>Создание новогодней 3D-открытки"</span>
                        <div className='ev-card-geo'>
                            <img src={geo} className='ev-card-geo-img'></img>
                            <span className='ev-card-geo-text'>м. Ленинская, пр-т Ленина, д. 20</span>
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    )
}

export default EvBlock