//import React from 'react'
import Header from './components/Header'
import SectionP from './components/SectionP'
import SectionA from './components/SectionA'
import Navbar from './components/Navbar'

import { Footer } from './components/Footer'
import {Aside} from './components/Aside'
const App = () => {
  return (
    <>
      <Header/>
      <Navbar/>
      <div style={{ display: 'flex', gap: '20px', padding: '10px' }}>
        <SectionP />
        <SectionA />
        <Aside />
      </div>
      <Footer/>
    </>
  )
}

export default App
