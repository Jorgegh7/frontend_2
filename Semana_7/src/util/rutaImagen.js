// Antepone BASE_URL a las rutas locales (las que empiezan con "/"),
// para que las imágenes también se encuentren cuando el sitio se publica
// bajo una subcarpeta, como en GitHub Pages.
export function rutaImagen(ruta) {
    if (!ruta || /^https?:\/\//.test(ruta)) return ruta
    return `${import.meta.env.BASE_URL}${ruta.replace(/^\//, '')}`
}