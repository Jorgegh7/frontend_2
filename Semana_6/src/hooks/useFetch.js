import { useCallback, useEffect, useState } from 'react'
import { MENSAJES_ERROR } from '../data/mensajesError.js'
import { mensajePorEstado } from '../util/mensajePorEstado.js'

// Hook que pide datos a la API y entrega su estado:
// datos, cargando, error, noEncontrado y una función para reintentar.
function useFetch(url) {
    const [datos, setDatos] = useState(null)
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState(null)
    const [noEncontrado, setNoEncontrado] = useState(false)

    // Contador que sirve para reintentar: al subirlo, el efecto se vuelve a ejecutar.
    const [intento, setIntento] = useState(0)

    useEffect(() => {
        // AbortController: "control remoto" de la petición.
        // Su señal (signal) se le entrega al fetch, y abort() la dispara.
        // Cancelar solo afecta al cliente: el navegador deja de esperar la
        // respuesta y la descarta. El servidor puede igual haber procesado el pedido.
        const controlador = new AbortController()

        async function cargar() {
            // Reinicia el estado: así no se ve el destino anterior mientras carga el nuevo.
            setCargando(true)
            setError(null)
            setNoEncontrado(false)
            setDatos(null)

            try {
                // Se pasa la señal para poder cancelar esta petición si cambia la url.
                const respuesta = await fetch(url, { signal: controlador.signal })

                // 404: el recurso no existe. No es un fallo, es un caso aparte.
                if (respuesta.status === 404) {
                    setNoEncontrado(true)
                    return
                }

                if (!respuesta.ok) {
                    setError(mensajePorEstado(respuesta.status))
                    return
                }

                setDatos(await respuesta.json())
            } catch (err) {
                // Una petición cancelada lanza AbortError a propósito.
                // No es una falla: la cancelamos nosotros, así que no se muestra nada.
                if (err.name === 'AbortError') return

                // TypeError: el fetch no pudo conectarse (sin red, servidor caído).
                // Cualquier otro error: la respuesta no se pudo leer como JSON.
                setError(
                    err instanceof TypeError
                        ? MENSAJES_ERROR.sinConexion
                        : MENSAJES_ERROR.formato,
                )
            } finally {
                // Si se canceló, ya empezó otra petición y es la que manda:
                // no hay que apagar el "cargando" por una respuesta que se descartó.
                if (!controlador.signal.aborted) {
                    setCargando(false)
                }
            }
        }

        cargar()

        // Limpieza: React la ejecuta antes de repetir el efecto (cambió url o intento)
        // y cuando la página desaparece. Cancela la petición que quedó pendiente,
        // para que una respuesta atrasada no pise a la actual.
        return () => controlador.abort()
    }, [url, intento])

    // Reintentar sin recargar la app: cambia "intento" y el efecto vuelve a correr.
    const reintentar = useCallback(() => setIntento((n) => n + 1), [])

    return { datos, cargando, error, noEncontrado, reintentar }
}

export default useFetch