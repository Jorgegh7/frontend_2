import { Link } from 'react-router'
import LibroCard from '../components/LibroCard'
import Cargando from '../components/Cargando'
import MensajeError from '../components/MensajeError'
import useFetch from '../hooks/useFetch'
import { SECCIONES } from '../data/presentacion.js'
import logo4 from '../assets/logo4.jpg'

function Inicio() {
    const destacados = useFetch('/api/libros?destacado=true')

    return (
        <div className="contenedor py-10">
            <div className="grid items-center gap-8 md:grid-cols-2">
                <div>
                    <h1 className="mb-4 text-5xl font-bold leading-tight text-bosque md:text-6xl">
                        Libros infantiles para leer, soñar y crecer
                    </h1>
                    <p className="mb-6 text-xl">
                        En Abejita Librera encuentras cuentos, historias de animales, aventuras y
                        mundos de fantasía para cada edad. Elige una categoría y deja que la
                        abejita te guíe.
                    </p>
                    <Link
                        to="/categorias"
                        className="inline-block rounded-full bg-miel px-8 py-3 text-lg font-bold text-tinta hover:bg-miel-oscuro"
                    >
                        Ver categorías
                    </Link>
                </div>

                <img
                    src={logo4}
                    alt="Abejita Librera: una abeja con anteojos leyendo un libro"
                    className="mx-auto w-full max-w-xl"
                />
            </div>

            <section className="mt-16">
                <h2 className="mb-6 text-center text-3xl font-bold text-bosque">
                    Conoce Abejita Librera
                </h2>

                <div className="grid gap-6 md:grid-cols-3">
                    {SECCIONES.map((seccion) => (
                        <div
                            key={seccion.titulo}
                            className="rounded-2xl border-2 border-hoja bg-crema p-6 shadow-md"
                        >
                            <h3 className="mb-2 text-xl font-bold text-bosque">{seccion.titulo}</h3>
                            <p>{seccion.texto}</p>
                        </div>
                    ))}
                </div>
            </section>
            <section className="mt-16">
                <h2 className="mb-6 text-3xl font-bold text-bosque">Libros destacados</h2>

                {destacados.cargando && <Cargando texto="Cargando libros destacados..." />}

                {destacados.error && (
                    <MensajeError
                        mensaje="No se pudieron cargar los libros destacados."
                        detalle={destacados.error}
                    />
                )}

                {!destacados.cargando && !destacados.error && destacados.datos && (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {destacados.datos.map((libro) => (
                            <LibroCard key={libro.id} libro={libro} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    )
}

export default Inicio