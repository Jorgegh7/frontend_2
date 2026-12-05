import { Routes, Route } from 'react-router'
import Navigation from './components/organisms/Navigation'
import Footer from './components/organisms/Footer'
import Inicio from './pages/Inicio'
import Destinos from './pages/Destinos'
import DetalleDestino from './pages/DetalleDestino'
import Contacto from './pages/Contacto'
import NoEncontrada from './pages/NoEncontrada'
import Pruebas from './pages/Pruebas'

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="grow">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/destinos" element={<Destinos />} />
          <Route path="/destinos/:id" element={<DetalleDestino />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="*" element={<NoEncontrada />} />
          <Route path="/pruebas" element={<Pruebas />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App