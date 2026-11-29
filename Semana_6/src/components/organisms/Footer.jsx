import { Link } from 'react-router'
import { RUTAS } from '../../data/rutas.js'
import { CONTACTO } from '../../data/contacto.js'

function Footer() {
    return (
        <footer className="bg-oceano py-8 text-white">
            <div className="contenedor">
                <div className="grid gap-8 md:grid-cols-3">
                    <div>
                        <h2 className="text-lg font-bold text-dorado">Destino Fácil</h2>
                        <p>Elige tu destino y planifica tu viaje en un solo lugar.</p>
                        <p>© 2026 Destino Fácil. Proyecto académico con datos de ejemplo.</p>
                    </div>

                    <div className="md:text-center">
                        <h2 className="text-lg font-bold text-dorado">Enlaces</h2>
                        <ul>
                            {RUTAS.map((ruta) => (
                                <li key={ruta.to}>
                                    <Link to={ruta.to} className="hover:underline">
                                        {ruta.texto}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:text-right">
                        <h2 className="text-lg font-bold text-dorado">Contacto</h2>
                        <p>{CONTACTO.correo}</p>
                        <p>{CONTACTO.telefono}</p>
                        <p>{CONTACTO.horario}</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer