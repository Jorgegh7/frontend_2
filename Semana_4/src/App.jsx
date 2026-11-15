import { Routes, Route } from 'react-router'
import Navigation from './components/Navigation'
import Inicio from './pages/Inicio'
import Categorias from './pages/Categorias'
import LibrosPorCategoria from './pages/LibrosPorCategoria'
import DetalleLibro from './pages/DetalleLibro'
import Contacto from './pages/Contacto'
import NoEncontrada from './pages/NoEncontrada'
import Footer from './components/Footer'

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="grow">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/categorias" element={<Categorias />} />
          <Route path="/categorias/:id" element={<LibrosPorCategoria />} />
          <Route path="/libros/:id" element={<DetalleLibro />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App