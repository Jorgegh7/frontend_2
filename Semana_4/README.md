# Abejita Librera

Tienda de libros infantiles hecha con React. Las categorías y los libros se consultan a una API REST simulada con MSW (Mock Service Worker), y la navegación usa React Router.
Desarrollo Frontend II (PFY2202), Duoc UC.

## Tecnologías

- React + Vite
- React Router (`react-router`)
- Tailwind CSS, con una paleta propia definida en `@theme` (miel, crema, verde hoja y marrón)
- MSW para simular la API REST en el navegador
- JavaScript, HTML y CSS

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

Luego abre la dirección que muestra la terminal (normalmente `http://localhost:5173`).

**Importante:** la API simulada solo se activa en modo desarrollo (`npm run dev`). Con `npm run build` y abriendo el resultado, la aplicación no tiene API y las páginas mostrarán un error. En la consola del navegador debe aparecer `[MSW] Mocking enabled.` si todo arrancó bien.

El archivo `public/mockServiceWorker.js` lo genera MSW y se puede recrear con:

```bash
npx msw init public/ --save
```

## Páginas y rutas

| Ruta | Página | Qué muestra |
|---|---|---|
| `/` | Inicio | Presentación, libros destacados (API) y quiénes somos |
| `/categorias` | Categorías | Tarjetas de las categorías (API) |
| `/categorias/:id` | Libros de una categoría | Nombre de la categoría y sus libros (API) |
| `/libros/:id` | Detalle del libro | Portada, autor, año, edad, descripción y precio (API) |
| `/contacto` | Contacto | Correo, teléfono, dirección y horario |
| `*` | No encontrada | Página 404 con enlace de regreso al inicio |

Desde una tarjeta de categoría se llega a sus libros, y desde una tarjeta de libro se llega a su detalle. La barra de navegación incluye un menú hamburguesa para pantallas pequeñas.

## API simulada

Los manejadores están en `src/mocks/handlers.js` y leen los datos de `src/mocks/db.json`. Cada respuesta tarda un segundo, a propósito, para poder ver el estado de carga.

| Método y dirección | Responde |
|---|---|
| `GET /api/categorias` | Lista de categorías |
| `GET /api/categorias/:id` | Una categoría, o error 404 si no existe |
| `GET /api/libros` | Todos los libros |
| `GET /api/libros?categoriaId=2` | Los libros de una categoría |
| `GET /api/libros?destacado=true` | Los libros destacados |
| `GET /api/libros/:id` | Un libro, o error 404 si no existe |

Para probar el manejo de errores, `GET /api/categorias?error=404` y `GET /api/categorias?error=500` responden con el error indicado.

## Cómo se consultan los datos

El hook `src/hooks/useFetch.js` recibe una dirección y devuelve `datos`, `cargando`, `error` y `noEncontrado`. Las páginas lo usan y deciden qué mostrar:

- **Cargando:** el componente `Cargando` (una abejita con un texto).
- **Error del servidor u otro fallo:** el componente `MensajeError`, con el detalle del código.
- **Error 404** (una categoría o un libro que no existe): la página `NoEncontrada`.
- **Con datos:** las tarjetas o el detalle.

## Estructura

```
src/
  components/   Navigation, Footer, CategoriaCard, LibroCard, Cargando, MensajeError
  data/         rutas.js, contacto.js, presentacion.js
  hooks/        useFetch.js
  mocks/        db.json, handlers.js, browser.js
  pages/        Inicio, Categorias, LibrosPorCategoria, DetalleLibro, Contacto, NoEncontrada
  util/         formatearPrecio.js
  assets/       logos e imágenes
public/
  libros/       portadas de los libros
  mockServiceWorker.js
```

`rutas.js` guarda los enlaces que usan la barra y el pie de página, y `contacto.js` los datos de contacto, para que nunca queden distintos entre un lugar y otro.

## Datos

El catálogo tiene 4 categorías (Cuentos, Animales, Aventuras y Fantasía) y 17 libros. Los identificadores son numéricos. Cada libro apunta a su categoría con `categoriaId`, y algunos llevan `destacado: true`. Los autores y años son de libros reales; las descripciones y los precios son de ejemplo.

## Autor

Jorge Gallardo Heck, estudiante de Analista Programador Computacional, Duoc UC Online.