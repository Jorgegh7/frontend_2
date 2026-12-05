import { useSearchParams } from 'react-router'
import DestinoCard from '../components/molecules/DestinoCard'
import Buscador from '../components/molecules/Buscador'
import Cargando from '../components/molecules/Cargando'
import MensajeError from '../components/molecules/MensajeError'
import EstadoVacio from '../components/molecules/EstadoVacio'
import useFetch from '../hooks/useFetch'
import { MENSAJES_ERROR } from '../data/mensajesError.js'
import { API_REST } from '../data/api.js'

function Destinos() {
    const [parametros, setParametros] = useSearchParams()
    const busqueda = parametros.get('q') ?? ''

    const url = busqueda
        ? `${API_REST}/destinos?q=${encodeURIComponent(busqueda)}`
        : `${API_REST}/destinos`

    const { datos: destinos, cargando, error, noEncontrado, reintentar } = useFetch(url)

    // Un 404 en una lista también se muestra como error, con el mensaje de la tabla.
    const falla = error ?? (noEncontrado ? `Error 404: ${MENSAJES_ERROR.codigos[404]}` : null)

    function buscar(texto) {
        setParametros(texto ? { q: texto } : {})
    }

    return (
        <div className="contenedor py-8">
            <h1 className="mb-2 text-3xl font-bold text-profundo">Destinos</h1>
            <p className="mb-6 text-lg">Elige un destino para ver sus vuelos y hoteles.</p>

            <div className="mb-8">
                <Buscador key={busqueda} valorInicial={busqueda} onBuscar={buscar} />
            </div>

            {cargando && <Cargando texto="Cargando destinos..." />}

            {falla && (
                <MensajeError
                    mensaje="No pudimos cargar los destinos."
                    detalle={falla}
                    onReintentar={reintentar}
                />
            )}

            {!cargando && !falla && destinos && destinos.length === 0 && (
                <div data-cy="destinos-vacio">
                    <EstadoVacio
                        titulo={
                            busqueda
                                ? `No encontramos destinos para "${busqueda}"`
                                : 'Todavía no hay destinos'
                        }
                        mensaje={busqueda ? 'Revisa el nombre o prueba con otro destino.' : undefined}
                        to={busqueda ? '/destinos' : undefined}
                        textoBoton={busqueda ? 'Ver todos los destinos' : undefined}
                    />
                </div>
            )}

            {!cargando && !falla && destinos && destinos.length > 0 && (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {destinos.map((destino) => (
                        <div key={destino.id} data-cy="tarjeta-destino" className="contents">
                            <DestinoCard destino={destino} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Destinos