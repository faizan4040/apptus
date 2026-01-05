import React from 'react'
import Header from './components/Header'
import Herosection from './components/Herosection'
import Services from './components/Services'
import Aboutus from './components/Aboutus'
import Global from './components/Global'
import Workflow from './components/Workflow'
import Technologies from './components/Technologies'
import DigitalPackage from './components/DigitalPackage'
import Developer from './components/developer'
import Achivement from './components/Achivement'
import { Testimonial } from './components/Testimonial'
import Faq from './components/Faq'
import Talk from './components/Talk'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Header/>
      <Herosection/>
      <Services/>
      <Aboutus/>
      <Global/>
      <Workflow/>
      <Technologies/>
      <DigitalPackage/>
      <Developer/>
      <Achivement/>
      <Testimonial/>
      <Faq/>
      <Talk/>
      <Footer/>
    </div>
  )
}

export default App