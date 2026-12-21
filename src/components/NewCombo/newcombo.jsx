import './newcombo.css'
import Record from '../RecordModal/record'
import lightning from '../../assets/lightning.svg'
import {useState} from 'react'
import Title from '../../components/Title'
import Button from '../button/button'

function NewCombo(){
    const [recordOpen, setRecordOpen]=useState(false)
    return(
        <>
        <div className='combo-cont'>
            <div className='combo-left'>
                <div className='combo-line-cont'>
                    <img src={lightning} alt='иконка молнии' className='combo-img'/>
                    <span className='combo-line-text'>до 31.12</span>
                </div>
                <Title color='#020747'>Новогоднее комбо</Title>
            </div>
            <div className='combo-right'>
                <div className='combo-right-block'>
                    <span className='combo-tight-text'>
                        При покупке зимнего лагеря скидка 15% на любой курс
                    </span>
                </div>
                <Button className='primary' color='#fff' back='#D91344'size='24px' onClick={()=>setRecordOpen(true)}>Записаться</Button>
            </div>
        </div>
        <Record
            recordtitle='Записаться на выгодных условиях'
            btntext='Отправить'
            isOpen={recordOpen}
            onClose={() => setRecordOpen(false)}
        />
        </>
    )
}

export default NewCombo