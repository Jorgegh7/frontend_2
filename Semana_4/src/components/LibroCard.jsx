import { Link } from 'react-router'
import { formatearPrecio } from '../util/formatearPrecio.js'

function LibroCard({ libro }) {
    const { id, titulo, autor, anio, edad, precio, portada } = libro

    return (
        <Link
            to={`/libros/${id}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-hoja bg-crema shadow-md transition hover:-translate-y-1 hover:shadow-lg"
        >
            <img
                src={portada}
                alt={`Portada de ${titulo}`}
                className="h-72 w-full bg-white object-contain p-4"
            />
            <div className="flex grow flex-col gap-1 p-4">
                <span className="w-fit rounded-full bg-miel px-3 py-1 text-xs font-bold text-tinta">
                    {edad}
                </span>
                <h3 className="text-lg font-bold text-bosque group-hover:underline">{titulo}</h3>
                <p className="text-sm">{autor} · {anio}</p>
                <p className="mt-auto pt-2 text-lg font-bold">{formatearPrecio(precio)}</p>
            </div>
        </Link>
    )
}

export default LibroCard