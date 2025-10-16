// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent';
import sideBarMenu from './config/sideBarMenu';

function App() {
  return (
    <BrowserRouter>
      <div className='flex'>
        <Sidebar sideBarMenu={sideBarMenu} />
        <MainContent />
      </div>
    </BrowserRouter>
  )
}

export default App
