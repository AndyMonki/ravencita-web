import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Inicio from './components/Inicio'
import Abrazo from './components/Abrazo'
import Corazones from './components/Corazones'
import FondoRotativo from './components/FondoRotativo'

function App() {
  return (
    <div className="app-container">
      <FondoRotativo />
      <Corazones />
      <div className="steam-card">
        <Inicio />
      </div>
    </div>
  );
}

export default App;