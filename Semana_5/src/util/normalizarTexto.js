// Deja un texto en una forma comparable: sin tildes, en minúsculas
// y sin espacios sobrantes. "  RÍO  de   Janeiro " pasa a "rio de janeiro".
export function normalizarTexto(texto) {
    return texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .trim()
}

// Indica si "texto" contiene lo buscado, ignorando tildes y mayúsculas.
export function contieneTexto(texto, busqueda) {
    return normalizarTexto(texto).includes(normalizarTexto(busqueda))
}