import "./hero.css"
import Button from '../button/button'
import people from '../../assets/people.svg'
import { useState } from "react"
import Record from '../RecordModal/record'

function Hero(){
    const [recordOpen, setRecordOpen]=useState(false)
    return(
        <>
        <div className='hero-section'>
            <span className="title">TOP IT ACADEMY -  международная академия <br/> цифровых технологий в Нижнем Новгороде!</span>
            <span className="text">Крупнейшая экосистема очного и онлайн-<br/>образования для всех возрастов, признанная <br/>ЮНЕСКО</span>
            <Button children='Записаться' className='primary' back='#fff' color='#D91344' size='24px'
            onClick={()=>setRecordOpen(true)} />
            <img src={people} className="people"/>
        </div>
        <Record
            btntext='Записаться'
            recordtitle='Поможем в выборе курса'
            isOpen={recordOpen}
            onClose={() => setRecordOpen(false)}
        />
        </>
    )
}

export default Hero