import Boton from '../components/atoms/Boton'

function NoEncontrada() {
    return (
        <div className="contenedor py-16 text-center">
            <p className="text-7xl font-extrabold text-oceano">404</p>
            <h1 data-cy="noencontrada-titulo" className="mt-4 text-3xl font-bold text-profundo">Página no encontrada</h1>
            <p className="mx-auto mt-2 max-w-md text-lg">
                Parece que te saliste de la ruta. La página que buscas no existe o cambió de lugar.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
                <div data-cy="noencontrada-boton-inicio">
                    <Boton to="/">Volver al inicio</Boton>
                </div>
                <div data-cy="noencontrada-boton-destinos">
                    <Boton to="/destinos" variante="secundario">
                        Ver destinos
                    </Boton>
                </div>
            </div>
        </div>
    )
}

export default NoEncontrada