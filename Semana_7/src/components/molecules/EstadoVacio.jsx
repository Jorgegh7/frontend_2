import Boton from '../atoms/Boton'

function EstadoVacio({ titulo, mensaje, textoBoton, to }) {
    return (
        <div className="rounded-2xl border-2 border-dashed border-oceano/30 bg-cielo/50 p-8 text-center">
            <span aria-hidden="true" className="text-4xl">
                🧳
            </span>
            <h3 className="mt-2 text-xl font-bold text-profundo">{titulo}</h3>
            {mensaje && <p className="mt-1">{mensaje}</p>}
            {to && textoBoton && (
                <div className="mt-4">
                    <Boton to={to}>{textoBoton}</Boton>
                </div>
            )}
        </div>
    )
}

export default EstadoVacio