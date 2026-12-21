import './edsystem.css'
import Title from '../Title'
import eng from '../../assets/english.png'
import music from '../../assets/music.png'
import college from '../../assets/college.png'
import univer from '../../assets/univer.png'
import sad from '../../assets/sad.png'
import school from '../../assets/shcool.svg'

function EdSystem(){
    return(
         <div className='ed-cont'>
            <Title className='tit-dir' color='white'>Образовательная экосистема Академии ТОП</Title>
            <div className='dir-cards'>
                <div className='dir-card'>
                    <div className='dir-line-med'>
                        <div className='line-img-purple'>
                            <img className='line-img' src={sad}/>
                        </div>
                        <div className='dir-line-text'>
                            <span className='dir-line-title'>Частный детский сад</span>
                            <span className='dir-line-subtitle'>2-7 лет</span>
                        </div>
                    </div>
                    <span className='dir-text'>Дети готовятся к миру будущего — изучают цифровые технологии, развивают гибкие навыки и осваивают английский язык</span>
                </div>
                <div className='dir-card'>
                    <div className='dir-line-light'>
                        <div className='line-img-orange'>
                            <img className='line-img' src={school}/>
                        </div>
                        <div className='dir-line-text'>
                            <span className='dir-line-title'>Частная школа</span>
                            <span className='dir-line-subtitle'>7-15 лет</span>
                        </div>
                    </div>
                    <span className='dir-text'>Новый формат школьного образования детей: классические дисциплины в сочетании с ИТ-технологиями, гибкими навыками и английским языком для успешного будущего вашего ребенка</span>
                </div>
                <div className='dir-card'>
                    <div className='dir-line-dark'>
                        <div className='line-img-green'>
                            <img className='line-img' src={college}/>
                        </div>
                        <div className='dir-line-text'>
                            <span className='dir-line-title'>ИТ-колледж</span>
                            <span className='dir-line-subtitle'>14-18+ лет</span>
                        </div>
                    </div>
                    <span className='dir-text'>Международный колледж цифровых технологий. Поступление без ОГЭ и ЕГЭ, диплом о среднем профессиональном образовании, востребованные ИТ-предметы. Предоставляется отсрочка от армии</span>
                </div>
                <div className='dir-card'>
                    <div className='dir-line-med'>
                        <div className='line-img-purple'>
                            <img className='line-img' src={univer}/>
                        </div>
                        <div className='dir-line-text'>
                            <span className='dir-line-title'>ИТ-университет</span>
                            <span className='dir-line-subtitle'>18+ лет</span>
                        </div>
                    </div>
                    <span className='dir-text'>Московский международный университет цифровых технологий. Подготовка топ-менеджеров, стажировки в российских и зарубежных компаниях, индивидуальный образовательный план</span>
                </div>
                <div className='dir-card'>
                    <div className='dir-line-light'>
                        <div className='line-img-orange'>
                            <img className='line-img' src={eng}/>
                        </div>
                        <div className='dir-line-text'>
                            <span className='dir-line-title'>Школа английского</span>
                            <span className='dir-line-subtitle'>для детей и взрослых</span>
                        </div>
                    </div>
                    <span className='dir-text'>Безопасная высокотехнологичная языковая школа. Гарантируем комфортное погружение в предмет с опытными профессиональными преподавателями</span>
                </div>
                <div className='dir-card'>
                    <div className='dir-line-dark'>
                        <div className='line-img-green'>
                            <img className='line-img' src={music}/>
                        </div>
                        <div className='dir-line-text'>
                            <span className='dir-line-title'>Не школа музыки</span>
                            <span className='dir-line-subtitle'>для детей и взрослых</span>
                        </div>
                    </div>
                    <span className='dir-text'>Нескучная Музыкальная школа – обучение взрослых и детей любого уровня игре на барабанах, гитаре, вокалу</span>
                </div>
            </div>
        </div>
    )
}

export default EdSystem