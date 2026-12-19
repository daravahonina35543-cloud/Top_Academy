import './App.css'
import Header from './components/header'
import Hero from './components/Hero/hero'
import Slider from './components/Slider/slider'
import Title from './components/Title'
import Courses from './components/Courses/courses'

function App() {

  return (
    <>
      <Header/>
      <Hero/>
      <Slider/>
      <Title>Курсы Академии Топ в Нижнем Новгороде</Title>
      <Courses/>
    </>
  )
}

export default App
