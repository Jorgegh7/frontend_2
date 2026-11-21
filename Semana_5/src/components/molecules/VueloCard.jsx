import Etiqueta from '../atoms/Etiqueta'
import { formatearPrecio } from '../../util/formatearPrecio.js'
import { formatearFecha } from '../../util/formatearFecha.js'

function VueloCard({ vuelo }) {
    const { aerolinea, origen, fechaSalida, fechaRegreso, precio, asientosDisponibles } = vuelo
    const agotado = asientosDisponibles === 0
    const pocos = asientosDisponibles > 0 && asientosDisponibles <= 5

    return (
        <article
            className={`flex flex-col gap-4 rounded-2xl border border-cielo bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between ${agotado ? 'opacity-60' : ''}`}
        >
            <div>
                <h4 className="text-lg font-bold text-profundo">{aerolinea}</h4>
                <p className="text-sm">Desde {origen}</p>
            </div>

            <div className="text-sm">
                <p>
                    <span className="font-bold">Ida:</span> {formatearFecha(fechaSalida)}
                </p>
                <p>
                    <span className="font-bold">Regreso:</span> {formatearFecha(fechaRegreso)}
                </p>
            </div>

            <div className="flex flex-col items-start gap-1 md:items-end">
                <p className="text-2xl font-bold text-oceano">{formatearPrecio(precio)}</p>
                <p className="text-xs">ida y vuelta</p>
                {agotado && <Etiqueta tono="agotado">Agotado</Etiqueta>}
                {pocos && <Etiqueta tono="dorado">Quedan {asientosDisponibles} asientos</Etiqueta>}
                {!agotado && !pocos && <Etiqueta>{asientosDisponibles} asientos disponibles</Etiqueta>}
            </div>
        </article>
    )
}

export default VueloCard