import './Events.css'
import Header from '../components/header'
import '../index.css'
import '../App.css'
import Footer from '../components/Footer'
import EvBlock from '../components/EventBlock/EvBlock'
import NewCombo from '../components/NewCombo/newcombo'
import Slider from '../components/Slider/slider'

function Events(){
    return(
        <>
        <Header/>
        <NewCombo/>
        <EvBlock/>
        <Slider/>
        <Footer/>
        </>
    )
}

export default Events