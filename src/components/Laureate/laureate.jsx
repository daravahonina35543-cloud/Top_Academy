import './laureate.css'
import laur from '../../assets/laureat.jpg'

function Laureate(){
    return(
        <div className='laur-cont'>
            <img src={laur} className='laur-img'/>
            <div className='laur-text'>
                <span className='laur-title'>Лауреат Национальной премии «Бренд года в России»</span>
                <span className='laur-subtitle'>Академия ТОП признана лучшим брендом в номинации образовательные услуги по оценкам независимого жюри</span>
            </div>
        </div>
    )
}

export default Laureate