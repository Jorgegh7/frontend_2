import { Link, useParams } from 'react-router'
import LibroCard from '../components/LibroCard'
import Cargando from '../components/Cargando'
import MensajeError from '../components/MensajeError'
import useFetch from '../hooks/useFetch'
import NoEncontrada from './NoEncontrada'

function LibrosPorCategoria() {
    const { id } = useParams()
    const categoria = useFetch(`/api/categorias/${id}`)
    const libros = useFetch(`/api/libros?categoriaId=${id}`)

    const cargando = categoria.cargando || libros.cargando
    const error = categoria.error || libros.error

    if (categoria.noEncontrado) {
        return <NoEncontrada />
    }

    return (
        <div className="contenedor py-8">
            <Link to="/categorias" className="mb-6 inline-block font-bold text-bosque hover:underline">
                ← Volver a las categorías
            </Link>

            {cargando && <Cargando texto="Cargando libros..." />}

            {error && (
                <MensajeError
                    mensaje="No se pudieron cargar los libros."
                    detalle={error}
                />
            )}

            {!cargando && !error && categoria.datos && libros.datos && (
                <>
                    <h1 className="mb-2 text-3xl font-bold text-bosque">{categoria.datos.nombre}</h1>
                    <p className="mb-8">{categoria.datos.descripcion}</p>

                    {libros.datos.length === 0 ? (
                        <p>Todavía no hay libros en esta categoría.</p>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {libros.datos.map((libro) => (
                                <LibroCard key={libro.id} libro={libro} />
                            ))}
                        </div>
                    )}
                </>
            )}
        </div>
    )
}

export default LibrosPorCategoria