import Title from '../Title'
import './sponsors.css'
import znan from '../../assets/znanie.svg'
import prof from '../../assets/profbud.svg'
import yac from '../../assets/yacloud.svg'
import ozon from '../../assets/ozo.svg'
import tap from '../../assets/tapwork.png'
import c1 from '../../assets/1cc.svg'
import sber from '../../assets/sber.svg'
import ino from '../../assets/innopolis.svg'
import gaz from '../../assets/gazprom.svg'
import mail from '../../assets/mail.svg'
import bilet from '../../assets/bilet.svg'
import ins from '../../assets/insait.svg'
import navig from '../../assets/navigator.svg'
import yand from '../../assets/yandex.svg'
import gis from '../../assets/2gis.svg'

function Sponsors(){
    return(
        <div className='sponsors-cont'>
            <Title color='#020747'>Партнеры академии топ</Title>
            <span className='spon-subt'>Компании, с которыми мы сотрудничаем</span>
            <div className='spon-rows'>
                <div className='spon-row'>
                    <div className='spon-green'>
                        <img src={yand} alt='яндекс' className='spon-img'/>
                    </div>
                    <div className='spon-green'>
                        <img src={yac} alt='яклауд'className='spon-img'/>
                    </div>
                    <div className='spon-green'>
                        <img src={ozon} alt='озон'className='spon-img'/>
                    </div>
                    <div className='spon-green'>
                        <img src={tap} alt='тап ворк'className='spon-img'/>
                    </div>
                    <div className='spon-green'>
                        <img src={c1} alt='1 с'className='spon-img'/>
                    </div>
                </div>
                <div className='spon-row'>
                    <div className='spon-blue'>
                        <img src={sber} alt='Сбер'className='spon-img'/>
                    </div>
                    <div className='spon-blue'>
                        <img src={ino} alt='иннополис'className='spon-img'/>
                    </div>
                    <div className='spon-blue'>
                        <img src={prof} alt='профессии будущего'className='spon-img'/>
                    </div>
                    <div className='spon-blue'>
                        <img src={gaz} alt='газпром'className='spon-img'/>
                    </div>
                    <div className='spon-blue'>
                        <img src={mail} alt='мэйл'className='spon-img'/>
                    </div>
                </div>
                <div className='spon-row'>
                    <div className='spon-red'>
                        <img src={znan} alt='знание'className='spon-img'/>
                    </div>
                    <div className='spon-red'>
                        <img src={gis} alt='тугис'className='spon-img'/>
                    </div>
                    <div className='spon-red'>
                        <img src={bilet} alt='билет в будущее'className='spon-img'/>
                    </div>
                    <div className='spon-red'>
                        <img src={ins} alt='инсайт'className='spon-img'/>
                    </div>
                    <div className='spon-red'>
                        <img src={navig} alt='навигатор образования'className='spon-img'/>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Sponsors