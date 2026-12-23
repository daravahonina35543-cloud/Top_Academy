import Footer from '../components/Footer'
import Header from '../components/header'
import './AboutPage.css'
import '../index.css'
import '../App.css'
import Hero from '../components/Hero/hero'
import EdSystem from '../components/EdSystem/edsystem'
import '../components/Directions/directions'
import Title from '../components/Title'
import AboutTop from '../components/AboutTop/abouttop'
import CitiLine from '../components/Sity-lines/sitylines'
import Laureate from '../components/Laureate/laureate'
import DipSlider from '../components/DiplomsSlider/DipSlider'
import Sponsors from '../components/Sponsors/sponsors'

function About() {
    return (
        <>
            <Header/>
            <Hero/>
            <EdSystem/>
            <Title color='#020747' >Академия Топ – это</Title>
            <AboutTop/>
            <CitiLine/>
            <Laureate/>
            <DipSlider/>
            <Sponsors/>
            <Footer/>
        </>
    )
}

export default About