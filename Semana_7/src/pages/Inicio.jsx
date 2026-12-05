import Boton from '../components/atoms/Boton'
import DestinoCard from '../components/molecules/DestinoCard'
import Cargando from '../components/molecules/Cargando'
import MensajeError from '../components/molecules/MensajeError'
import EstadoVacio from '../components/molecules/EstadoVacio'
import useFetch from '../hooks/useFetch'
import { PASOS } from '../data/presentacion.js'
import { MENSAJES_ERROR } from '../data/mensajesError.js'
import logo from '../assets/logoFondoAzul.jpg'
import { API_REST } from '../data/api.js'

function Inicio() {
    const { datos, cargando, error, noEncontrado, reintentar } = useFetch(`${API_REST}/destinos`)

    // Un 404 en una lista también se muestra como error, con el mensaje de la tabla.
    const falla = error ?? (noEncontrado ? `Error 404: ${MENSAJES_ERROR.codigos[404]}` : null)
    const populares = datos ? datos.slice(0, 3) : []

    return (
        <div className="contenedor space-y-16 py-8">
            <section className="grid items-center gap-8 overflow-hidden rounded-3xl bg-oceano p-8 text-white md:grid-cols-2 md:p-12">
                <div className="space-y-4">
                    <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
                        Elige tu destino y planifica tu viaje
                    </h1>
                    <p className="text-lg text-white/90">
                        Vuelos y hoteles de cada destino, con precios, fechas y disponibilidad,
                        en un solo lugar.
                    </p>
                    <div data-cy="boton-ver-destinos">
                        <Boton to="/destinos">Ver destinos</Boton>
                    </div>
                </div>

                <img src={logo} alt="Destino Fácil" className="mx-auto w-full max-w-md" />
            </section>

            <section>
                <h2 className="mb-6 text-center text-3xl font-bold text-profundo">
                    Así de fácil
                </h2>
                <div className="grid gap-6 md:grid-cols-3">
                    {PASOS.map((paso) => (
                        <div key={paso.titulo} className="rounded-2xl bg-cielo/60 p-6">
                            <h3 className="mb-2 text-xl font-bold text-oceano">{paso.titulo}</h3>
                            <p>{paso.texto}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <h2 className="mb-6 text-3xl font-bold text-profundo">Destinos populares</h2>

                {cargando && <Cargando texto="Cargando destinos..." />}

                {falla && (
                    <MensajeError
                        mensaje="No pudimos cargar los destinos."
                        detalle={falla}
                        onReintentar={reintentar}
                    />
                )}

                {!cargando && !falla && datos && populares.length === 0 && (
                    <EstadoVacio titulo="Todavía no hay destinos" mensaje="Vuelve a intentarlo más tarde." />
                )}

                {!cargando && !falla && populares.length > 0 && (
                    <>
                        <div className="grid gap-6 md:grid-cols-3">
                            {populares.map((destino) => (
                                <DestinoCard key={destino.id} destino={destino} />
                            ))}
                        </div>
                        <div className="mt-8 text-center">
                            <Boton to="/destinos">Ver todos los destinos</Boton>
                        </div>
                    </>
                )}
            </section>
        </div>
    )
}

export default Inicio