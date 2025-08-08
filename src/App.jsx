import { Routes, Route } from 'react-router-dom'
import Atributos from './Atributos/Atributos'
import Arquetipos from './Arquetipos/Arquetipos'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Atributos />} />
      <Route path="/arquetipos" element={<Arquetipos />} />
    </Routes>
  )
}

export default App; // Esta linha é essencial
