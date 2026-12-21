
import './sitylines.css'

function CitiLine() {
    const cities1 = [
        'Великий Новгород', 'Выборг', 'Якутск', 'Екатеринбург',
        'Владимир', 'Ярославль', 'Орёл', 'Анапа', 'Вологда',
        'Йошкар-Ола', 'Казань', 'Мурманск', 'Калининград',
        'Нижний Новгород'
    ]

    const cities2 = [
        'Ростов-на-Дону', 'Тула', 'Находка', 'Сызрань',
        'Кострома', 'Уфа', 'Петропавловск-Камчатский',
        'Чита', 'Санкт-Петербург', 'Калуга', 'Барнаул',
        'Омск', 'Орехово-Зуево', 'Брянск'
    ]

    return (
        <>
        <div className='citi-line'></div>
        <div className="running-lines">
            {[cities1, cities2].map((cities, index) => (
                <div className="running-line" key={index}>
                    <div className={`running-track ${index === 1 ? 'reverse' : ''}`}>
                        {[1, 2].map((group) => (
                            <div className="running-group" key={group}>
                                {cities.map((city) => (
                                    <span className='citi-text' key={city}>{city}</span>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
        <div className='citi-line'></div>
        </>
    )
}

export default CitiLine
