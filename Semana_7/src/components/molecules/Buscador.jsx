import { useState } from 'react'
import Boton from '../atoms/Boton'

function Buscador({ valorInicial = '', onBuscar }) {
    const [texto, setTexto] = useState(valorInicial)

    function enviar(evento) {
        evento.preventDefault()
        onBuscar(texto.trim())
    }

    return (
        <form
            onSubmit={enviar}
            role="search"
            className="flex flex-col items-start gap-3 sm:flex-row sm:items-center"
        >
            <label htmlFor="buscador-destinos" className="sr-only">
                Buscar destino
            </label>
            <input
                id="buscador-destinos"
                data-cy="buscador-campo"
                type="search"
                value={texto}
                onChange={(evento) => setTexto(evento.target.value)}
                placeholder="Busca por destino o país"
                className="w-full rounded-full border-2 border-cielo px-5 py-3 focus:border-oceano focus:outline-none sm:w-auto sm:flex-1"
            />
            <Boton type="submit">Buscar</Boton>
        </form>
    )
}

export default Buscador