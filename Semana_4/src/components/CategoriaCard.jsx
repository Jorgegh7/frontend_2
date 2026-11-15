import { Link } from 'react-router'

function CategoriaCard({ categoria }) {
    const { id, nombre, descripcion } = categoria

    return (
        <Link
            to={`/categorias/${id}`}
            className="group flex h-full flex-col justify-between rounded-2xl border-2 border-hoja bg-crema p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
        >
            <div>
                <h2 className="mb-2 text-2xl font-bold text-bosque group-hover:underline">
                    {nombre}
                </h2>
                <p>{descripcion}</p>
            </div>
            <span className="mt-4 inline-block w-fit rounded-full bg-miel px-4 py-1 text-sm font-bold text-tinta">
                Ver libros →
            </span>
        </Link>
    )
}

export default CategoriaCard