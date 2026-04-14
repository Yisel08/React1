import React from 'react'
import programacion from '../assets/programacion.png'  // importar imagen
import './Aside.css'
export const Aside = () => {
  return (
    <div className='aside'>
      <img src={programacion} alt="software" />
    </div>
  )
}
