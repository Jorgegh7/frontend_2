import { Link, useParams } from 'react-router'
import Cargando from '../components/Cargando'
import MensajeError from '../components/MensajeError'
import useFetch from '../hooks/useFetch'
import { formatearPrecio } from '../util/formatearPrecio.js'
import NoEncontrada from './NoEncontrada'

function DetalleLibro() {
    const { id } = useParams()
    const { datos: libro, cargando, error, noEncontrado } = useFetch(`/api/libros/${id}`)

    if (noEncontrado) {
        return <NoEncontrada />
    }

    return (
        <div className="contenedor py-8">
            {cargando && <Cargando texto="Cargando libro..." />}

            {error && (
                <MensajeError
                    mensaje="No se pudo cargar el libro."
                    detalle={error}
                />
            )}

            {!cargando && !error && libro && (
                <>
                    <Link
                        to={`/categorias/${libro.categoriaId}`}
                        className="mb-6 inline-block font-bold text-bosque hover:underline"
                    >
                        ← Volver a la categoría
                    </Link>

                    <div className="grid gap-8 md:grid-cols-[1fr_1.5fr]">
                        <img
                            src={libro.portada}
                            alt={`Portada de ${libro.titulo}`}
                            className="mx-auto max-h-[28rem] w-full rounded-2xl border-2 border-hoja bg-white object-contain p-4 shadow-md"
                        />

                        <div>
                            <span className="rounded-full bg-miel px-3 py-1 text-sm font-bold text-tinta">
                                {libro.edad}
                            </span>
                            <h1 className="mt-3 text-4xl font-bold text-bosque">{libro.titulo}</h1>
                            <p className="mt-1 text-lg">
                                {libro.autor} · {libro.anio}
                            </p>
                            <p className="mt-6 text-lg">{libro.descripcion}</p>
                            <p className="mt-6 text-3xl font-bold">{formatearPrecio(libro.precio)}</p>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export default DetalleLibro