import { Link, useParams } from 'react-router'
import { useQuery } from '@apollo/client/react'
import Etiqueta from '../components/atoms/Etiqueta'
import Cargando from '../components/molecules/Cargando'
import MensajeError from '../components/molecules/MensajeError'
import SeccionVuelos from '../components/organisms/SeccionVuelos'
import SeccionHoteles from '../components/organisms/SeccionHoteles'
import useFetch from '../hooks/useFetch'
import { OBTENER_VUELOS, OBTENER_HOTELES } from '../graphql/operaciones'
import NoEncontrada from './NoEncontrada'
import { mensajeDeErrorGraphQL } from '../graphql/mensajeDeError'
import { rutaImagen } from '../util/rutaImagen.js'
import { API_REST } from '../data/api.js'

function DetalleDestino() {
    const { id } = useParams()

    // REST: los datos del destino
    const { datos: destino, cargando, error, noEncontrado, reintentar } = useFetch(`${API_REST}/destinos/${id}`)


    // GraphQL: dos consultas independientes, cada una con su propio estado
    const consultaVuelos = useQuery(OBTENER_VUELOS, { variables: { destinoId: id } })
    const consultaHoteles = useQuery(OBTENER_HOTELES, { variables: { destinoId: id } })

    if (noEncontrado) {
        return <NoEncontrada />
    }

    return (
        <div className="contenedor py-8">
            <Link
                to="/destinos"
                data-cy="volver-destinos"
                className="mb-6 inline-flex items-center gap-2 font-bold text-oceano hover:underline"
            >
                <span aria-hidden="true">←</span>
                Volver a destinos
            </Link>

            <div className="space-y-10">
                {cargando && <Cargando texto="Cargando destino..." />}

                {error && (
                    <MensajeError
                        mensaje="No pudimos cargar el destino."
                        detalle={error}
                        onReintentar={reintentar}
                    />
                )}

                {!cargando && !error && destino && (
                    <>
                        <section className="grid gap-8 md:grid-cols-2 md:items-center">
                            <img
                                src={rutaImagen(destino.imagen)}
                                alt={`Vista de ${destino.nombre}`}
                                className="h-72 w-full rounded-2xl object-cover shadow-md"
                            />

                            <div className="space-y-3">
                                <Etiqueta>{destino.pais}</Etiqueta>
                                <h1 data-cy="detalle-titulo" className="text-4xl font-bold text-profundo">{destino.nombre}</h1>
                                <p className="text-lg">{destino.descripcion}</p>

                                <h2 className="pt-2 text-lg font-bold text-oceano">Actividades populares</h2>
                                <ul className="flex flex-wrap gap-2">
                                    {destino.actividades.map((actividad) => (
                                        <li key={actividad}>
                                            <Etiqueta tono="dorado">{actividad}</Etiqueta>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </section>

                        <div data-cy="seccion-vuelos">
                            <SeccionVuelos
                                vuelos={consultaVuelos.data?.vuelos}
                                cargando={consultaVuelos.loading}
                                error={mensajeDeErrorGraphQL(consultaVuelos.error)}
                                onReintentar={() => consultaVuelos.refetch().catch(() => { })}
                            />
                        </div>
                        <div data-cy="seccion-hoteles">
                            <SeccionHoteles
                                hoteles={consultaHoteles.data?.hoteles}
                                cargando={consultaHoteles.loading}
                                error={mensajeDeErrorGraphQL(consultaHoteles.error)}
                                onReintentar={() => consultaHoteles.refetch().catch(() => { })}
                            />
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default DetalleDestino