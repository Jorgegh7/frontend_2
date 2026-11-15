import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { RUTAS } from '../data/rutas.js'
import logo2 from '../assets/logo2.png'

function estiloLink({ isActive }) {
    return isActive
        ? 'font-bold text-tinta underline decoration-2 underline-offset-4'
        : 'font-medium text-tinta hover:underline'
}

function Navigation() {
    const [abierto, setAbierto] = useState(false)

    return (
        <nav className="bg-miel">
            <div className="contenedor flex flex-wrap items-center justify-between py-4">
                <Link to="/">
                    <img
                        src={logo2}
                        alt="Abejita Librera"
                        className="-my-2 h-14 w-auto mix-blend-multiply"
                    />
                </Link>

                <button
                    type="button"
                    onClick={() => setAbierto(!abierto)}
                    aria-label="Abrir o cerrar el menú"
                    aria-expanded={abierto}
                    className="rounded-md px-3 py-1 text-2xl text-tinta md:hidden"
                >
                    {abierto ? '✕' : '☰'}
                </button>

                <ul
                    className={`${abierto ? 'flex' : 'hidden'} w-full flex-col gap-3 pt-4 md:flex md:w-auto md:flex-row md:gap-6 md:pt-0`}
                >
                    {RUTAS.map((ruta) => (
                        <li key={ruta.to}>
                            <NavLink
                                to={ruta.to}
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