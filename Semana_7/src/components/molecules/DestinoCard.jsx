import { Link } from 'react-router'
import Etiqueta from '../atoms/Etiqueta'
import { rutaImagen } from '../../util/rutaImagen.js'

function DestinoCard({ destino }) {
    const { id, nombre, pais, descripcion, imagen } = destino

    return (
        <Link
            to={`/destinos/${id}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cielo bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
        >
            <img
                src={rutaImagen(imagen)}
                alt={`Vista de ${nombre}`}
                className="h-48 w-full object-cover"
            />

            <div className="flex grow flex-col gap-2 p-5">
                <Etiqueta>{pais}</Etiqueta>
                <h3 className="text-xl font-bold text-profundo group-hover:text-oceano">
                    {nombre}
                </h3>
                <p className="grow">{descripcion}</p>
                <span className="mt-2 w-fit rounded-full bg-dorado px-5 py-2 font-bold text-profundo group-hover:bg-dorado-oscuro">
                    Ver vuelos y hoteles
                </span>
            </div>
        </Link>
    )
}

export default DestinoCard