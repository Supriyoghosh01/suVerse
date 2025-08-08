import React from 'react'
import Sidebar from './components/Sidebar/Sidebar'
import Main from './components/Main/Main'
import axios from 'axios'

const App = () => {
  return (
    <div className='flex'>
      <Sidebar/>
      <div className='overflow-auto'>
      <Main/>
      </div>
    </div>
  )
}

export default App

