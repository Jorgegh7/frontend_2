const TONOS = {
    cielo: 'bg-cielo text-profundo',
    dorado: 'bg-dorado text-profundo',
    agotado: 'bg-red-100 text-red-700',
}

function Etiqueta({ children, tono = 'cielo' }) {
    return (
        <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${TONOS[tono]}`}
        >
            {children}
        </span>
    )
}

export default Etiqueta