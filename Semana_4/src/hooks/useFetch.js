import { useEffect, useState } from 'react'

function useFetch(url) {
  const [datos, setDatos] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [noEncontrado, setNoEncontrado] = useState(false)

  useEffect(() => {
    async function cargar() {
      setCargando(true)
      setError(null)
      setNoEncontrado(false)

      try {
        const respuesta = await fetch(url)

        if (respuesta.status === 404) {
          setNoEncontrado(true)
          return
        }

        if (!respuesta.ok) {
          throw new Error(`Error ${respuesta.status}`)
        }

        setDatos(await respuesta.json())
      } catch (err) {
        setError(err.message)
      } finally {
        setCargando(false)
      }
    }

    cargar()
  }, [url])

  return { datos, cargando, error, noEncontrado }
}

export default useFetch