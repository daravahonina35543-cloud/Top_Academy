import './slider.css'
import Slide from '../Slide/slide'
import { useState } from 'react'
import card1 from '../../assets/card1.jpg'
import card2 from '../../assets/card2.jpg'
import card3 from '../../assets/card3.jpg'
import card4 from '../../assets/card4.png'
import left from '../../assets/arrow-left.svg'
import right from '../../assets/arrow-right.svg'

function Slider(){
    const [currentSlide, setCurrentSlide] = useState(0)

    const slides = [
        {
            img: card1,
            alt: 'Дед Мороз',
            title: 'Заберите подарок от Тайного Санты',
            subtitle: 'Оставьте заявку на любой курс и получите полезный новогодний подарок',
            btnclass: 'primary',
            btnchild: 'Записаться',
            btnback: '#63D3BD',
            btncolor: '#1B0D43',
            hasModal: true
        },
        {
            img: card2,
            alt: 'Зимний лагерь',
            title: 'Зимний лагерь + скидка на курсы',
            subtitle: 'При покупке зимнего лагеря получите скидку 15% на любой курс. Только до конца декабря',
            btnclass: 'primary',
            btnchild: 'Записаться',
            btnback: '#63D3BD',
            btncolor: '#1B0D43',
            hasModal: true
        },
        {
            img: card3,
            alt: 'Акция',
            title: 'Акция 1+1: Второе обучение со скидкой 50%',
            subtitle: 'Освойте новую профессию сами и подарите IT-старт ребенку.  Предложение ограничено!',
            btnclass: 'secondary',
            btnchild: 'Забронировать место',
            btnback: '#fff',
            btncolor: '#1B0D43',
            hasModal: false
            
        },
        {
            img: card4,
            alt: 'Скидка',
            title: 'Скидка 80% детям участников СВО',
            subtitle: 'Дарим возможность детям и подросткам получить качественное образование при любых обстоятельствах',
            btnclass: 'secondary',
            btnchild: 'Читать подробности',
            btnback: '#fff',
            btncolor: '#1B0D43',
            hasModal: false
        }
    ]

    function nextSlide() {
        setCurrentSlide((prev) =>
            (prev + 1) % slides.length
        )
    }

    function prevSlide() {
        setCurrentSlide((prev) =>
            (prev - 1 + slides.length) % slides.length
        )
    }

    return (
        <div className="slider">
            <div className="slides">
                <Slide {...slides[currentSlide]} />
            </div>

            <div className="slider-buttons">
                <button onClick={prevSlide} className='slider-btn'>
                    <img src={left} alt='стрелка влево'/>
                </button>
                <button onClick={nextSlide} className='slider-btn'>
                    <img src={right} alt='стрелка вправо'/>
                </button>
            </div>
        </div>
    )
}

export default Slider