import CategoriaCard from '../components/CategoriaCard'
import Cargando from '../components/Cargando'
import MensajeError from '../components/MensajeError'
import useFetch from '../hooks/useFetch'

function Categorias() {
    const { datos: categorias, cargando, error } = useFetch('/api/categorias')

    return (
        <div className="contenedor py-8">
            <h1 className="mb-6 text-3xl font-bold text-bosque">Categorías</h1>

            {cargando && <Cargando texto="Cargando categorías..." />}

            {error && (
                <MensajeError
                    mensaje="No se pudieron cargar las categorías."
                    detalle={error}
                />
            )}

            {!cargando && !error && categorias && (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {categorias.map((categoria) => (
                        <CategoriaCard key={categoria.id} categoria={categoria} />
                    ))}
                </div>
            )}
        </div>
    )
}

export default Categorias