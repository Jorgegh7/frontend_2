import { Link } from 'react-router'

function NoEncontrada() {
    return (
        <div className="contenedor py-16 text-center">
            <p className="text-6xl font-bold text-bosque">404</p>
            <h1 className="mt-4 text-3xl font-bold text-tinta">Página no encontrada</h1>
            <p className="mt-2">La página que buscas no existe o cambió de lugar.</p>
            <Link
                to="/"
                className="mt-6 inline-block rounded-lg bg-miel px-6 py-3 font-bold text-tinta hover:bg-miel-oscuro"
            >
                Volver al inicio
            </Link>
        </div>
    )
}

export default NoEncontrada