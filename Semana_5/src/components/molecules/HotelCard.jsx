import Etiqueta from '../atoms/Etiqueta'
import { formatearPrecio } from '../../util/formatearPrecio.js'
import { formatearFecha } from '../../util/formatearFecha.js'

function HotelCard({ hotel }) {
    const { nombre, estrellas, precioNoche, disponibleDesde, disponibleHasta, habitacionesDisponibles } = hotel
    const agotado = habitacionesDisponibles === 0
    const pocas = habitacionesDisponibles > 0 && habitacionesDisponibles <= 3

    return (
        <article
            className={`flex flex-col gap-4 rounded-2xl border border-cielo bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between ${agotado ? 'opacity-60' : ''}`}
        >
            <div className="flex flex-col items-start gap-1">
                <h4 className="text-lg font-bold text-profundo">{nombre}</h4>
                <Etiqueta tono="dorado">
                    <span aria-hidden="true">{'★'.repeat(estrellas)}</span>
                    <span className="sr-only">{estrellas} estrellas</span>
                </Etiqueta>
            </div>

            <p className="text-sm">
                Disponible del {formatearFecha(disponibleDesde)} al {formatearFecha(disponibleHasta)}
            </p>

            <div className="flex flex-col items-start gap-1 md:items-end">
                <p className="text-2xl font-bold text-oceano">{formatearPrecio(precioNoche)}</p>
                <p className="text-xs">por noche</p>
                {agotado && <Etiqueta tono="agotado">Agotado</Etiqueta>}
                {pocas && (
                    <Etiqueta tono="dorado">
                        {habitacionesDisponibles === 1
                            ? 'Queda 1 habitación'
                            : `Quedan ${habitacionesDisponibles} habitaciones`}
                    </Etiqueta>
                )}
                {!agotado && !pocas && <Etiqueta>{habitacionesDisponibles} habitaciones disponibles</Etiqueta>}
            </div>
        </article>
    )
}

export default HotelCard