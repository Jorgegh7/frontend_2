import { Link } from 'react-router'
import { RUTAS } from '../data/rutas.js'

function Footer() {
    return (
        <footer className="bg-miel py-8 text-tinta">
            <div className="contenedor">
                <div className="grid gap-8 md:grid-cols-3">
                    <div>
                        <h2 className="text-lg font-bold">Abejita Librera</h2>
                        <p>Cuentos para leer, soñar y crecer.</p>
                        <p>© 2026 Abejita Librera.</p>
                        <p>Todos los derechos reservados.</p>
                    </div>

                    <div className="md:text-center">
                        <h2 className="font-bold">Enlaces</h2>
                        <ul>
                            {RUTAS.map((ruta) => (
                                <li key={ruta.to}>
                                    <Link to={ruta.to} className="hover:underline">{ruta.texto}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:text-right">
                        <h2 className="font-bold">Contacto</h2>
                        <p>contacto@abejitalibrera.cl</p>
                        <p>Lun a Sáb: 10:00 a 19:00</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer