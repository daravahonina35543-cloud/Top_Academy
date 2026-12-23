import './DipSlider.css'
import { useState } from 'react'
import Diploms from '../Diploms/diploms'
import img1 from '../../assets/d1.png'
import img2 from '../../assets/d2.png'
import left from '../../assets/arrow-left.svg'
import right from '../../assets/arrow-right.svg'
import '../Slider/slider'

function DipSlider() {
    const [currentSlide, setCurrentSlide] = useState(0)

    const diplom = [
        {
            img: img1,
            alt: 'дипломы',
            title: 'Подтверждение ваших навыков',
            subtitle: 'После обучения студент получит диплом о профессиональной переподготовке установленного образца или международный сертификат на двух языках. Лицензия Л035-012298-77/00181120'
        },
        {
            img: img2,
            alt: 'сертификаты',
            title: 'Международная сертификация',
            subtitle: 'Готовим студентов Академии к прохождению профессиональной сертификации Cisco, Microsoft, Autodesk по профилю обучения. Следим за актуальными требованиями экзаменов, чтобы выпускники могли подтвердить свою квалификацию на международном уровне.'
        },
    ]

    function nextSlide() {
        setCurrentSlide((prev) => (prev + 1) % diplom.length)
    }

    function prevSlide() {
        setCurrentSlide((prev) => (prev - 1 + diplom.length) % diplom.length)
    }

    return (
        <div className="slider-dpl">
            <div className="slides">
                <Diploms {...diplom[currentSlide]} />
            </div>
        
            <div className="slider-buttons">
                <button onClick={prevSlide} className="slider-btn">
                    <img src={left} alt="Назад" />
                </button>

                <button onClick={nextSlide} className="slider-btn">
                    <img src={right} alt="Вперёд" />
                </button>
            </div>
        </div>
    )
}

export default DipSlider