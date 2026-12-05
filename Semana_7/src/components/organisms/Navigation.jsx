import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { RUTAS } from '../../data/rutas.js'
import logoFondoAzul from '../../assets/logoFondoAzul.jpg'

function estiloLink({ isActive }) {
    return isActive
        ? 'font-bold text-white underline decoration-dorado decoration-4 underline-offset-8'
        : 'font-semibold text-white/80 hover:text-white'
}

function Navigation() {
    const [abierto, setAbierto] = useState(false)

    return (
        <nav className="bg-oceano">
            <div className="contenedor flex flex-wrap items-center justify-between py-2">
                <Link to="/" onClick={() => setAbierto(false)}>
                    <img src={logoFondoAzul} alt="Destino Fácil" className="h-14 w-auto" />
                </Link>

                <button
                    type="button"
                    onClick={() => setAbierto(!abierto)}
                    aria-label="Abrir o cerrar el menú"
                    aria-expanded={abierto}
                    className="rounded-md px-3 py-1 text-2xl text-white md:hidden"
                >
                    {abierto ? '✕' : '☰'}
                </button>

                <ul
                    className={`${abierto ? 'flex' : 'hidden'} w-full flex-col gap-3 pb-3 pt-4 md:flex md:w-auto md:flex-row md:gap-8 md:py-0`}
                >
                    {RUTAS.map((ruta) => (
                        <li key={ruta.to}>
                            <NavLink
                                to={ruta.to}
                                data-cy={`menu-${ruta.texto.toLowerCase()}`}
                                end={ruta.to === '/'}
                                className={estiloLink}
                                onClick={() => setAbierto(false)}
                            >
                                {ruta.texto}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    )
}

export default Navigation