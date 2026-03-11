import React from 'react'
import Navbar from './Component/Navbar/Navbar'
import Hero from './Component/Navbar/Hero/hero'
import Programms from './Component/Programms/Programms'
import Title from './Component/Title/Title'
import About from './Component/AboutSection/About'
import Campus from './Component/Campus/Campus'

const App = () => {
  return (
    <div>
       <Navbar/> 
       <Hero/>
       <div className="container">
        <Title subTitle = "Our services" title = "What you want !"/> 
        <Programms />
        <About/>
        <Title subTitle="Our services" title="What you want !" /> 
    <Campus/>
       </div>
      
      
    </div>
  )
}

export default App
