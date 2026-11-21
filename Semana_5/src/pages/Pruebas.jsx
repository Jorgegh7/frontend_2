import { useState } from 'react'
import Boton from '../components/atoms/Boton'
import Etiqueta from '../components/atoms/Etiqueta'
import Cargando from '../components/molecules/Cargando'
import MensajeError from '../components/molecules/MensajeError'
import EstadoVacio from '../components/molecules/EstadoVacio'
import useFetch from '../hooks/useFetch'
import { ESCENARIOS } from '../data/escenariosPrueba.js'
import { MENSAJES_ERROR } from '../data/mensajesError.js'

// Hace la petición del escenario elegido y muestra el componente que corresponde.
function Resultado({ url }) {
    const { datos, cargando, error, noEncontrado, reintentar } = useFetch(url)

    if (cargando) {
        return <Cargando texto="Esperando la respuesta..." />
    }

    if (noEncontrado) {
        return (
            <MensajeError
                mensaje="Ese recurso no existe."
                detalle={`Error 404: ${MENSAJES_ERROR.codigos[404]}`}
            />
        )
    }

    if (error) {
        return (
            <MensajeError mensaje="La solicitud falló." detalle={error} onReintentar={reintentar} />
        )
    }

    if (Array.isArray(datos) && datos.length === 0) {
        return (
            <EstadoVacio
                titulo="No encontramos destinos"
                mensaje="Revisa el nombre o prueba con otro destino."
            />
        )
    }

    if (Array.isArray(datos)) {
        return (
            <div className="space-y-3 rounded-2xl border border-cielo bg-cielo/40 p-6">
                <p className="font-bold text-oceano">Respuesta correcta: llegaron {datos.length} destinos.</p>
                <ul className="flex flex-wrap gap-2">
                    {datos.map((destino) => (
                        <li key={destino.id}>
                            <Etiqueta tono="dorado">{destino.nombre}</Etiqueta>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    return (
        <div className="rounded-2xl border border-cielo bg-cielo/40 p-6">
            <p className="font-bold text-oceano">Respuesta correcta: llegó el destino {datos.nombre}.</p>
        </div>
    )
}

function Pruebas() {
    const [activo, setActivo] = useState(null)

    function probar(escenario) {
        const marca = crypto.randomUUID()
        const separador = escenario.url.includes('?') ? '&' : '?'
        const url = escenario.conToken
            ? `${escenario.url}${separador}token=${marca}`
            : escenario.url

        setActivo({ titulo: escenario.titulo, url, marca })
    }

    return (
        <div className="contenedor py-8">
            <h1 className="mb-2 text-3xl font-bold text-profundo">Pruebas de estados</h1>
            <p className="mb-8 text-lg">
                Página de apoyo para ver cómo responde la interfaz ante cada situación de la API.
                Solo funciona con la API simulada (modo desarrollo).
            </p>

            <div className="grid gap-4 md:grid-cols-2">
                {ESCENARIOS.map((escenario) => (
                    <div
                        key={escenario.id}
                        className="flex flex-col items-start gap-3 rounded-2xl border border-cielo bg-white p-5 shadow-sm"
                    >
                        <h2 className="text-lg font-bold text-profundo">{escenario.titulo}</h2>
                        <p className="grow text-sm">{escenario.descripcion}</p>
                        <Boton onClick={() => probar(escenario)}>Probar</Boton>
                    </div>
                ))}
            </div>

            <section className="mt-10" aria-live="polite">
                <h2 className="mb-4 text-2xl font-bold text-profundo">
                    Resultado{activo ? `: ${activo.titulo}` : ''}
                </h2>

                {activo ? (
                    <Resultado key={activo.marca} url={activo.url} />
                ) : (
                    <p>Elige un escenario y presiona «Probar».</p>
                )}
            </section>
        </div>
    )
}

export default Pruebas