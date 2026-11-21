import VueloCard from '../molecules/VueloCard'
import Cargando from '../molecules/Cargando'
import MensajeError from '../molecules/MensajeError'
import EstadoVacio from '../molecules/EstadoVacio'

function SeccionVuelos({ vuelos, cargando = false, error = null, onReintentar }) {
    return (
        <section aria-label="Vuelos disponibles">
            <h2 className="mb-4 text-2xl font-bold text-profundo">Vuelos</h2>

            {cargando && <Cargando texto="Cargando vuelos..." />}

            {error && (
                <MensajeError
                    mensaje="No pudimos cargar los vuelos."
                    detalle={error}
                    onReintentar={onReintentar}
                />
            )}

            {!cargando && !error && vuelos && vuelos.length === 0 && (
                <EstadoVacio
                    titulo="No hay vuelos disponibles"
                    mensaje="Prueba con otro destino o revisa los hoteles."
                />
            )}

            {!cargando && !error && vuelos && vuelos.length > 0 && (
                <div className="space-y-4">
                    {vuelos.map((vuelo) => (
                        <VueloCard key={vuelo.id} vuelo={vuelo} />
                    ))}
                </div>
            )}
        </section>
    )
}

export default SeccionVuelos