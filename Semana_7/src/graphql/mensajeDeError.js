import {
    CombinedGraphQLErrors,
    ServerError,
    ServerParseError,
} from '@apollo/client/errors'
import { MENSAJES_ERROR } from '../data/mensajesError.js'
import { mensajePorEstado } from '../util/mensajePorEstado.js'

// Traduce un error de Apollo a un mensaje en español para el usuario.
// Apollo Client 4 entrega cada tipo de fallo como una clase distinta,
// y cada una tiene un método estático "is" para reconocerla.
export function mensajeDeErrorGraphQL(error) {
    if (!error) return null

    // El servidor respondió con un código de error HTTP (por ejemplo, 500).
    if (ServerError.is(error)) return mensajePorEstado(error.statusCode)

    // El servidor respondió algo que no es JSON válido.
    if (ServerParseError.is(error)) return MENSAJES_ERROR.formato

    // La consulta llegó, pero la respuesta trae errores de GraphQL.
    if (CombinedGraphQLErrors.is(error)) return MENSAJES_ERROR.consulta

    // fetch no pudo conectarse (sin red): Apollo deja pasar el TypeError tal cual.
    if (error instanceof TypeError) return MENSAJES_ERROR.sinConexion

    return MENSAJES_ERROR.inesperado
}