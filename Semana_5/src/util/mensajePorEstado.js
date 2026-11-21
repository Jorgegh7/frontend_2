import { MENSAJES_ERROR } from '../data/mensajesError.js'

// Arma el mensaje para el usuario a partir del código de estado HTTP:
// busca el código en la lista y, si no está, usa un mensaje de respaldo.
// Lo usan tanto REST (useFetch) como GraphQL, para que los dos fallen igual.
export function mensajePorEstado(estado) {
  const respaldo =
    estado >= 500 ? MENSAJES_ERROR.servidorGenerico : MENSAJES_ERROR.clienteGenerico

  return `Error ${estado}: ${MENSAJES_ERROR.codigos[estado] ?? respaldo}`
}