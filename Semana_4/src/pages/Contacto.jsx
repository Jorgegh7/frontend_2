import { CONTACTO } from '../data/contacto.js'

const DATOS = [
    { titulo: 'Escríbenos', texto: CONTACTO.correo },
    { titulo: 'Llámanos', texto: CONTACTO.telefono },
    { titulo: 'Visítanos', texto: CONTACTO.direccion },
    { titulo: 'Horario', texto: CONTACTO.horario },
]

function Contacto() {
    return (
        <div className="contenedor py-8">
            <h1 className="mb-2 text-3xl font-bold text-bosque">Contacto</h1>
            <p className="mb-8">
                ¿Buscas un libro o tienes una duda? Escríbenos o pásate por la tienda.
            </p>

            <div className="grid gap-6 sm:grid-cols-2">
                {DATOS.map((dato) => (
                    <div
                        key={dato.titulo}
                        className="rounded-2xl border-2 border-hoja bg-papel p-6 text-center shadow-md"
                    >
                        <h2 className="mb-2 text-lg font-bold text-bosque">{dato.titulo}</h2>
                        <p>{dato.texto}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Contacto