import abejaCarga from '../assets/abeja.png'

function Cargando({ texto = 'Cargando...' }) {
    return (
        <div role="status" className="flex flex-col items-center gap-2 py-8">
            <img
                src={abejaCarga}
                alt=""
                aria-hidden="true"
                className="h-28 w-28 animate-pulse object-contain"
            />
            <p className="text-lg">{texto}</p>
        </div>
    )
}

export default Cargando