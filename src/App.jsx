import React from 'react'
import { Navbar} from './Components/Navbar'
import { Home } from './Pages/Home'

export const App = () => {
  return (
    <div className='px-4 md:px-16 lg:px-32'>
      <Navbar/>
      <Home />
    </div>
  )
}
