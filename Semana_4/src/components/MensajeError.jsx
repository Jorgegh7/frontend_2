function MensajeError({ mensaje = 'Algo salió mal.', detalle }) {
    return (
        <div
            role="alert"
            className="rounded-2xl border-2 border-red-300 bg-red-50 p-4 text-red-700"
        >
            <p className="text-lg font-bold">{mensaje}</p>
            {detalle && <p className="mt-1 text-sm">Detalle: {detalle}</p>}
        </div>
    )
}

export default MensajeError