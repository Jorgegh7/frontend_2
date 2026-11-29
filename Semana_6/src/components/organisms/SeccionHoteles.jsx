import HotelCard from '../molecules/HotelCard'
import Cargando from '../molecules/Cargando'
import MensajeError from '../molecules/MensajeError'
import EstadoVacio from '../molecules/EstadoVacio'

function SeccionHoteles({ hoteles, cargando = false, error = null, onReintentar }) {
    return (
        <section aria-label="Hoteles disponibles">
            <h2 className="mb-4 text-2xl font-bold text-profundo">Hoteles</h2>

            {cargando && <Cargando texto="Cargando hoteles..." />}

            {error && (
                <MensajeError
                    mensaje="No pudimos cargar los hoteles."
                    detalle={error}
                    onReintentar={onReintentar}
                />
            )}

            {!cargando && !error && hoteles && hoteles.length === 0 && (
                <EstadoVacio
                    titulo="No hay hoteles disponibles"
                    mensaje="Prueba con otro destino o revisa los vuelos."
                />
            )}

            {!cargando && !error && hoteles && hoteles.length > 0 && (
                <div className="space-y-4">
                    {hoteles.map((hotel) => (
                        <HotelCard key={hotel.id} hotel={hotel} />
                    ))}
                </div>
            )}
        </section>
    )
}

export default SeccionHoteles