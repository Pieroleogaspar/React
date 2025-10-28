import { useState } from 'react'


function App() {
  return (
    <>
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/" element={<LivroList />} />
          <Route path="/novo" element={<LivroForm />} />
          <Route path="/editar/:id" element={<LivroForm />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
