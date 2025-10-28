import { useState } from 'react'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import ContatoList from './components/ContatoList'
import ContatoForm from './components/ContatoForm'
import Menu from './components/Menu'


function App() {
  
  return (
    <>
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/" element={<ContatoList />} />
          <Route path="/novo" element={<ContatoForm />} />
          <Route path="/editar/:id" element={<ContatoForm />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
