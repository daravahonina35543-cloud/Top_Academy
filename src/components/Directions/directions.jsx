import Title from '../Title'
import './directions.css'
import star from '../../assets/star.png'
import kid from '../../assets/kid.png'
import kanikuli from '../../assets/kanikuli.png'
import man from '../../assets/man.png'
import all from '../../assets/allkurse.png'

function Directions(){
    return(
        <div className='dir-cont'>
            <Title className='tit-dir' color='white'>Направления обучения в Нижнем Новгороде</Title>
            <div className='dir-cards'>
                <div className='dir-card'>
                    <div className='dir-line-med'>
                        <div className='line-img-purple'>
                            <img className='line-img' src={star}/>
                        </div>
                        <div className='dir-line-text'>
                            <span className='dir-line-title'>Курсы по ИИ</span>
                            <span className='dir-line-subtitle'>Для детей и взрослых</span>
                        </div>
                    </div>
                    <span className='dir-text'>Обучение работе с нейросетями. Включает составление запросов, генерацию контента, автоматизацию бизнес-процессов, анализ данных и создание ИИ-агентов</span>
                </div>
                <div className='dir-card'>
                    <div className='dir-line-light'>
                        <div className='line-img-orange'>
                            <img className='line-img' src={kid}/>
                        </div>
                        <div className='dir-line-text'>
                            <span className='dir-line-title'>Курсы для детей</span>
                            <span className='dir-line-subtitle'>7-8 лет</span>
                        </div>
                    </div>
                    <span className='dir-text'>Доп. образование для маленьких студентов в Академии ТОП: робототехника, компьютерная грамотность, безопасность в Интернете, разработка игр и многое другое</span>
                </div>
                <div className='dir-card'>
                    <div className='dir-line-dark'>
                        <div className='line-img-green'>
                            <img className='line-img' src={kanikuli}/>
                        </div>
                        <div className='dir-line-text'>
                            <span className='dir-line-title'>Каникулы</span>
                            <span className='dir-line-subtitle'>7-8 лет</span>
                        </div>
                    </div>
                    <span className='dir-text'>Городские и выездные каникулярные программы для детей и подростков реализуются круглый год во всех городах присутствия Академии, а также за рубежом: в ОАЭ, Малайзии, Сингапуре и других странах</span>
                </div>
                <div className='dir-card'>
                    <div className='dir-line-med'>
                        <div className='line-img-purple'>
                            <img className='line-img' src={man}/>
                        </div>
                        <div className='dir-line-text'>
                            <span className='dir-line-title'>Курсы для взрослых</span>
                            <span className='dir-line-subtitle'>18+ лет</span>
                        </div>
                    </div>
                    <span className='dir-text'>Профессиональная переподготовка, короткие программы, подготовительные курсы - выбор за Вами. Обучение с нуля, стажировки во время обучения, гарантии трудоустройства, гос. диплом</span>
                </div>
                <div className='dir-card'>
                    <div className='dir-line-light'>
                        <div className='line-img-orange'>
                            <img className='line-img' src={all}/>
                        </div>
                        <div className='dir-line-text'>
                            <span className='dir-line-title'>Академия онлайн</span>
                            <span className='dir-line-subtitle'>для детей и взрослых</span>
                        </div>
                    </div>
                    <span className='dir-text'>Полноценное обучение в удалённом формате. ИТ и английский, подготовка к экзаменам</span>
                </div>
            </div>
        </div>
    )
}

export default Directions