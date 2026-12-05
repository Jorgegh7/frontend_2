function Cargando({ texto = 'Cargando...' }) {
    return (
        <div role="status" className="flex flex-col items-center gap-3 py-10">
            <span
                aria-hidden="true"
                className="h-12 w-12 animate-spin rounded-full border-4 border-cielo border-t-oceano"
            />
            <p className="text-lg font-semibold text-profundo">{texto}</p>
        </div>
    )
}

export default Cargando