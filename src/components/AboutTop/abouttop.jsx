import './abouttop.css'
import Title from '../Title'

function AboutTop(){
    return(
        <div className='about-cont'>
            <div className='about-block'>
                <Title color='#020747'>№1</Title>
                <span className='about-subtitle'>в сфере образования</span>
            </div>
            <div className='about-block'>
                <Title color='#020747'>500+</Title>
                <span className='about-subtitle'>филиалов в разных городах</span>
            </div>
            <div className='about-block'>
                <Title color='#020747'>6</Title>
                <span className='about-subtitle'>стран</span>
            </div>
            <div className='about-block'>
                <Title color='#020747'>250 000</Title>
                <span className='about-subtitle'>выпускников</span>
            </div>
            <div className='about-block'>
                <Title color='#020747'>4.9</Title>
                <span className='about-subtitle'>рейтинг на Яндекс.отзывах</span>
            </div>
        </div>
    )
}

export default AboutTop

