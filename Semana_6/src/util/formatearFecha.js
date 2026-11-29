const formato = new Intl.DateTimeFormat('es-CL', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
})

export function formatearFecha(fechaIso) {
    const [anio, mes, dia] = fechaIso.split('-').map(Number)
    return formato.format(new Date(anio, mes - 1, dia))
}