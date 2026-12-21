

import './courses.css'
import CourseCard from '../CourseCard/coursecard'
import { useState, useEffect, useRef } from 'react'

import img1 from '../../assets/python.png'
import img2 from '../../assets/ai.png'
import img3 from '../../assets/ailive.png'
import img4 from '../../assets/mak.png'
import img5 from '../../assets/rakets.png'
import img6 from '../../assets/kletka.png'
import img7 from '../../assets/ozon.png'
import img8 from '../../assets/1c.png'
import img9 from '../../assets/vibecode.png'
import img10 from '../../assets/winter.png'
import img11 from '../../assets/brain.png'
import img12 from '../../assets/game.png'
import img13 from '../../assets/pc.png'
import arrleft from '../../assets/arrow-left.svg'
import arrright from '../../assets/arrow-right.svg'
import Button from '../button/button'
import Record from '../RecordModal/record'

function Courses() {
    const [recordOpen, setRecordOpen]=useState(false)
    const [position, setPosition] = useState(0)
    const [containerWidth, setContainerWidth] = useState(0)
    const windowRef = useRef(null)

    const cards = [
        { img: img1, title: "Разработка на Python (Пайтон)", subtitle: "Возраст 16+ лет", alt: "питон" },
        { img: img2, title: "ИИ: нейросети для увеличения дохода", subtitle: "Возраст 16+ лет", alt: "искусственный интеллект" },
        { img: img3, title: "Искусственный интеллект для жизни: от первых шагов", subtitle: "Возраст 16+ лет", alt: "искусственный интеллект" },
        { img: img4, title: "Малая Компьютерная Академия", subtitle: "Возраст 9-14 лет", alt: "Малая Компьютерная Академия" },
        { img: img5, title: "Компьютерная подготовка для детей 7-8 лет", subtitle: "Возраст 7-8 лет", alt: "ракета" },
        { img: img1, title: "Программирование на Python для детей", subtitle: "Возраст 9-12 лет", alt: "питон" },
        { img: img6, title: "Нейросети для детей: обучение ИИ с нуля", subtitle: "Возраст 9-12 лет", alt: "искусственный интеллект" },
        { img: img7, title: "Менеджер маркетплейсов", subtitle: "Возраст 16+ лет", alt: "озон" },
        { img: img8, title: "1C-программирование и администрирование", subtitle: "Возраст 16+ лет", alt: "1С" },
        { img: img9, title: "Курс по ИИ-программированию (Вайбкодинг)", subtitle: "Возраст 14+ лет", alt: "вайбкодинг" },
        { img: img10, title: "Зимние IT-каникулы", subtitle: "Возраст 7-14 лет", alt: "айти каникулы" },
        { img: img11, title: "Академия цифровых навыков для детей", subtitle: "Возраст 7-14 лет", alt: "цифровые навыки" },
        { img: img12, title: "Нейросети для быстрого создания игр", subtitle: "Возраст 12-18 лет", alt: "нейросети" },
        { img: img13, title: "Нейросети для подростков - Обучение ИИ с нуля", subtitle: "Возраст 13+ лет", alt: "нейросети" }
    ]

    useEffect(() => {
        const element = windowRef.current
        if (!element) return

        const observer = new ResizeObserver((entries) => {
            setContainerWidth(entries[0].contentRect.width)
        })

        observer.observe(element)
        return () => observer.disconnect()
    }, [])

    const columnsPerPage = Math.min(
        3,
        Math.max(1, Math.floor((containerWidth + 40) / (386 + 40)))
    )

    const columns = []

    for (let i = 0; i < cards.length; i += 2) {
        columns.push(cards.slice(i, i + 2))
    }

    const pages = []

    for (let i = 0; i < columns.length; i += columnsPerPage) {
        pages.push(columns.slice(i, i + columnsPerPage))
    }

    useEffect(() => {
        setPosition(prev => Math.min(prev, pages.length - 1))
    }, [pages.length])

    return (
        <div className="courses-slider">
            <div className="courses-window" ref={windowRef}>
                <div
                    className="courses-track"
                    style={{
                        transform: `translateX(-${position * 100}%)`
                    }}
                >
                    {pages.map((page, index) => (
                        <div
                            className="courses-page"
                            key={index}
                            style={{
                                gridTemplateColumns: `repeat(${columnsPerPage}, minmax(0, 386px))`
                            }}
                        >
                            {page.map((column, columnIndex) => (
                                <div className="courses-column" key={columnIndex}>
                                    {column.map(card => (
                                        <CourseCard key={card.title} {...card} />
                                    ))}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            <div className="courses-controls">
                <button
                    type="button"
                    onClick={() => setPosition(prev => Math.max(prev - 1, 0))}
                    disabled={position === 0}
                >
                    <img src={arrleft} alt="Назад" />
                </button>

                <button
                    type="button"
                    onClick={() => setPosition(prev => Math.min(prev + 1, pages.length - 1))}
                    disabled={position >= pages.length - 1}
                >
                    <img src={arrright} alt="Вперёд" />
                </button>
            </div>
            <div className='slider-btns'>
        <Button onClick={()=>setRecordOpen(true)} className='primary' back='#63D3BD' color='#020747' size='24px'>Подобрать курс</Button>
        <Button className='secondary'  color='#020747' size='24px'>Все курсы</Button>
      </div>
       <Record
            btntext='Отправить'
            recordtitle='Подобрать курс'
            isOpen={recordOpen}
            onClose={() => setRecordOpen(false)}
        />
        </div>
    )
}

export default Courses
