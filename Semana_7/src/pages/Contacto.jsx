import { TARJETAS_CONTACTO } from '../data/contacto.js'

function Contacto() {
    return (
        <div className="contenedor py-8">
            <h1 data-cy="contacto-titulo" className="mb-2 text-3xl font-bold text-profundo">Contacto</h1>
            <p className="mb-8 text-lg">
                ¿Tienes dudas sobre un destino o quieres armar tu viaje? Estamos para ayudarte.
            </p>

            <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
                {TARJETAS_CONTACTO.map((dato) => (
                    <div
                        key={dato.titulo}
                        className="rounded-2xl border border-cielo bg-cielo/60 p-6 text-center shadow-sm"
                    >
                        <h2 className="mb-2 text-lg font-bold text-oceano">{dato.titulo}</h2>
                        <p>{dato.texto}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Contacto