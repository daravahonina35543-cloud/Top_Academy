import './App.css'
import Header from './components/header'
import Hero from './components/Hero/hero'
import Slider from './components/Slider/slider'
import Title from './components/Title'
import Courses from './components/Courses/courses'
import Directions from './components/Directions/directions'

function App() {

  return (
    <>
      <Header/>
      <Hero/>
      <Slider/>
      <Title color='#020747'>Курсы Академии Топ в Нижнем Новгороде</Title>
      <Courses/>
      <Directions/>
    </>
  )
}

export default App
