import './record.css'
import close from '../../assets/close.svg'
import Form from '../Form/form'
import max from '../../assets/max.svg'

function Record({ isOpen, onClose,btntext,recordtitle }) {
    return (
        <div
            className={`overlay ${isOpen ? "active" : ""}`}
            onClick={onClose}
        >
            <div
                className="record-modal"
                onClick={(e) => e.stopPropagation()}
            >
            <div className={`r-cont ${isOpen ? "active" : ""}`}
                onClick={(e) => e.stopPropagation()}>
                    <div className='close-cont'>
                        <button className='close-btn' onClick={onClose}>
                            <img src={close} className='close' alt='закрыть'/>
                        </button>
                    </div>
                    <span className='r-title'> {recordtitle} </span>
                    <span className='r-subtitle'>Оставьте заявку, и менеджеры ответят на все вопросы по обучению.</span>
                    <div className='r-form'>
                        <Form>Ваше имя</Form>
                        <Form>Электронная почта</Form>
                    </div>
                    <div className='r-form'>
                        <Form>Телефон</Form>
                        <Form>Корпус</Form>
                    </div>
                    <div className='r-form'>
                        <button className='r-btn'> {btntext} </button>
                        <button className='r-max'>
                            <img src={max} className='max'alt='мессенджер макс'/>
                            Задать вопрос
                        </button>
                    </div>
                    <span className='r-subscr'>
                        Нажимая на кнопку, я соглашаюсь на 
                        <a href='https://nn.top-academy.ru/static/doc/privacy.pdf' className='pers_d'><u> обработку персональных данных</u></a> 
                    </span>
            </div>
                
            </div>
        </div>
    )
}

export default Record