import './footer.css'
import yout from '../assets/youtube.svg'
import vk from '../assets/vk.svg'
import ok from '../assets/ok.svg'
import rut from '../assets/rutube.svg'
import dzen from '../assets/dzen.svg'
import tg from '../assets/telegramm.svg'

function Footer(){
    return(
        <div className='footer'>
            <div className='fot-info'>
                <div className='fot-info-col'>
                    <span className='fot-info-col-title'>Адрес</span>
                    <span className='fot-info-col-text'>Нижний Новгород, м. Горьковская, ул. Пискунова, д. 59</span>
                    <span className='fot-info-col-text'>Другие филиалы (4)</span>
                </div>
                <div className='fot-info-col'>
                    <span className='fot-info-col-title'>Приемная комиссия</span>
                    <span className='fot-info-col-text'>nn@top-academy.ru</span>
                    <span className='fot-info-col-text'>8 (831) 201-00-41</span>
                </div>
                <div className='fot-info-col'>
                    <span className='fot-info-col-title'>Контакты</span>
                    <span className='fot-info-col-text'>Сведения об организации</span>
                    <div className='fot-social-cont'>
                        <a href='https://www.youtube.com/channel/UCQRZA1Bq1kUbzQTmuKqhwjA'>
                        <div className='fot-social'>
                            <img src={yout} className='fot-social-img'/>
                        </div>
                        </a>
                        <a href='https://vk.ru/top_academy_nn'>
                        <div className='fot-social'>
                            <img src={vk} className='fot-social-img'/>
                        </div>
                        </a>
                        <a href='https://ok.ru/group/53947416182977'>
                        <div className='fot-social'>
                            <img src={ok} className='fot-social-img'/>
                        </div>
                        </a>
                        <a href='https://t.me/itacademy_top'>
                        <div className='fot-social'>
                            <img src={tg} className='fot-social-img'/>
                        </div>
                        </a>
                        <a href='https://dzen.ru/id/5e725cd27fd03e050f501e26'>
                        <div className='fot-social'>
                            <img src={dzen} className='fot-social-img'/>
                        </div>
                        </a>
                        <a href='https://rutube.ru/channel/41002751'>
                            <div className='fot-social'>
                                <img src={rut} className='fot-social-img'/>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
            <span className='fot-title'>Наши курсы</span>
            <div className='foot-all-cours'>
            <div className='foot-cours-cont'>
                <span className='fot-info-col-text'>Для взрослых</span>
                <div className='foot-cours'>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Программирование</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Дизайн</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Анализ данных</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Маркетинг</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Менеджмент</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Онлайн-образование</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-light'>Все крусы</span>
                    </div>
                </div>
            </div>
            <div className='foot-cours-cont'>
                <span className='fot-info-col-text'>Для детей</span>
                <div className='foot-cours'>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Каникулы</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Программирование</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Курсы для начинающих</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Колледж</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Дизайн</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Подготовка к ОГЭ</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-light'>Все крусы</span>
                    </div>
                </div>
            </div>

            <div className='foot-cours-cont'>
                <span className='fot-info-col-text'>Для подростков</span>
                <div className='foot-cours'>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Программирование</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Дизайн</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Анализ данных</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Маркетинг</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Тестирование</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Высшее образование</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-light'>Все крусы</span>
                    </div>
                </div>
            </div>
            <div className='foot-cours-cont'>
                <span className='fot-info-col-text'>Направления</span>
                <div className='foot-cours'>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Колледж</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Школа</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Университет</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Ментальная арифметика</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Английский</span>
                    </div>
                    <div className='foot-cours-textcont'>
                        <span className='fot-info-col-text'>Музыка</span>
                    </div>
                </div>
            </div>
            </div>
            <div className='foot-postscr'>
                <span className='fot-info-col-light'>© 2008 – 2026 Компьютерная Академия Топ</span>
                <span className='fot-info-col-light'>Политика конфиденциальности и Правовая информация</span>
            </div>
        </div>
    )
}

export default Footer