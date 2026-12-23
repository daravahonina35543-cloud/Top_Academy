import './App.css'
import Header from './components/header'
import Hero from './components/Hero/hero'
import Slider from './components/Slider/slider'
import Title from './components/Title'
import Courses from './components/Courses/courses'
import Directions from './components/Directions/directions'
import NewCombo from './components/NewCombo/newcombo'
import EdSystem from './components/EdSystem/edsystem'
import AboutTop from './components/AboutTop/abouttop'
import CitiLine from './components/Sity-lines/sitylines'
import Laureate from './components/Laureate/laureate'
import Footer from './components/Footer'

function App() {

  return (
    <>
      <Header/>
      <Hero/>
      <Slider/>
      <Title color='#020747'>Курсы Академии Топ в Нижнем Новгороде</Title>
      <Courses/>
      <Directions/>
      <NewCombo/>
      <EdSystem/>
      <Title color='#020747' >Академия Топ – это</Title>
      <AboutTop/>
      <CitiLine/>
      <Laureate/>
      <Footer/>
    </>
  )
}

export default App
