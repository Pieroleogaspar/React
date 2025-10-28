import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [contador, setContador] = useState(0) // hooks  (de estado)

  function aumentar(){
    setContador(contador + 1)
  }

  function diminuir(){
    setContador(contador - 1)
  }

  function zerar(){
    setContador(0)
  }

  return (
    <>
        <h1>Exemplo de React</h1>
      <div className="card">
        <button onClick={aumentar}>
          Aumentar valor
        </button>

        <button onClick={diminuir}>
          Diminuir valor
        </button>

        <button onClick={zerar}>
          Voltar ao valor 0
        </button>

        <p>Valor Atual: {contador}
        </p>
      </div>
    </>
  )
}

export default App
