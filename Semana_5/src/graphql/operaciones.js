import { gql } from '@apollo/client'

export const OBTENER_VUELOS = gql`
  query ObtenerVuelos($destinoId: ID!) {
    vuelos(destinoId: $destinoId) {
      id
      aerolinea
      origen
      fechaSalida
      fechaRegreso
      precio
      asientosDisponibles
    }
  }
`

export const OBTENER_HOTELES = gql`
  query ObtenerHoteles($destinoId: ID!) {
    hoteles(destinoId: $destinoId) {
      id
      nombre
      estrellas
      precioNoche
      disponibleDesde
      disponibleHasta
      habitacionesDisponibles
    }
  }
`