import { Link } from 'react-router'

const ESTILOS = {
    principal: 'bg-dorado text-profundo hover:bg-dorado-oscuro',
    secundario: 'bg-oceano text-white hover:bg-profundo',
}

function Boton({ children, to, onClick, type = 'button', variante = 'principal' }) {
    const clases = `inline-block rounded-full px-6 py-3 font-bold transition ${ESTILOS[variante]}`

    if (to) {
        return (
            <Link to={to} className={clases}>
                {children}
            </Link>
        )
    }

    return (
        <button type={type} onClick={onClick} className={clases}>
            {children}
        </button>
    )
}

export default Boton