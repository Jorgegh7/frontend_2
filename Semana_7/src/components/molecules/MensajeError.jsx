import Boton from '../atoms/Boton'

function MensajeError({ mensaje = 'Algo salió mal.', detalle, onReintentar }) {
    return (
        <div
            role="alert"
            className="rounded-2xl border-2 border-red-300 bg-red-50 p-6 text-center text-red-700"
        >
            <p className="text-lg font-bold">{mensaje}</p>
            {detalle && <p className="mt-1 text-sm">{detalle}</p>}
            {onReintentar && (
                <div className="mt-4">
                    <Boton variante="secundario" onClick={onReintentar}>
                        Reintentar
                    </Boton>
                </div>
            )}
        </div>
    )
}

export default MensajeError