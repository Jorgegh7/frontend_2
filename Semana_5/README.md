# Destino Fácil

Aplicación web de una agencia de viajes hecha con React. El usuario explora destinos, elige uno y ve los vuelos y hoteles disponibles, con precios, fechas y disponibilidad.

Los datos llegan de dos backends simulados con MSW (Mock Service Worker): una API **REST** para los destinos y una API **GraphQL** para los vuelos y hoteles.

Proyecto de la actividad sumativa de la Semana 5, Desarrollo Frontend II (PFY2202), Duoc UC.

## Qué hace

- Lista los destinos disponibles, con país y actividades populares (REST).
- Permite buscar un destino por nombre o país, sin importar tildes ni mayúsculas.
- Al elegir un destino, muestra su ficha y consulta sus **vuelos** y **hoteles** (GraphQL), cada uno con su precio, fechas y disponibilidad.
- Muestra avisos claros cuando una consulta está en curso, falla, no encuentra nada o termina sin resultados.
- Se adapta a celular, tableta y escritorio.

## Tecnologías

| Tecnología | Uso |
|---|---|
| React + Vite | Interfaz y entorno de desarrollo |
| React Router (`react-router`) | Navegación entre páginas, sin recargar |
| Tailwind CSS | Estilos y diseño responsivo |
| MSW `^2.15.0` | Backend simulado (REST y GraphQL) |
| Apollo Client 4 + GraphQL | Consultas de vuelos y hoteles, con su caché |

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

Luego abre la dirección que muestra la terminal (normalmente `http://localhost:5173`). En la consola del navegador debe aparecer `[MSW] Mocking enabled.`

**Importante:** la API simulada solo se enciende en modo desarrollo (`npm run dev`). Con `npm run build` el sitio no tiene backend y las páginas mostrarán un error de conexión.

Si MSW no arranca, el archivo `public/mockServiceWorker.js` se regenera con:

```bash
npx msw init public/ --save
```

## Páginas y rutas

| Ruta | Página | Qué muestra |
|---|---|---|
| `/` | Inicio | Presentación, pasos y destinos populares (REST) |
| `/destinos` | Destinos | Lista de destinos con buscador (REST) |
| `/destinos/:id` | Detalle del destino | Ficha del destino (REST) con sus vuelos y hoteles (GraphQL) |
| `/contacto` | Contacto | Datos de contacto |
| `/pruebas` | Pruebas de estados | Página de apoyo, fuera del menú: permite provocar cada situación de la API simulada |
| `*` | No encontrada | Página 404 con enlaces de regreso |

El destino que no existe (`/destinos/99`) también muestra la página 404.

## API REST (simulada)

Definida en `src/mocks/handlers.js`. Cada respuesta tarda un segundo, a propósito, para poder ver el estado de carga.

| Método y dirección | Responde |
|---|---|
| `GET /api/destinos` | Lista de destinos |
| `GET /api/destinos?q=texto` | Destinos cuyo nombre o país coincide con el texto. Sin coincidencias responde `200` con una lista vacía |
| `GET /api/destinos/:id` | Un destino, o `404` si no existe |

Para probar los errores, `GET /api/destinos?error=404` y `GET /api/destinos?error=500` responden con el error indicado.

## API GraphQL (simulada)

Todas las operaciones llegan a una sola dirección (`GRAPHQL_ENDPOINT`, en `src/graphql/endpoint.js`) y MSW las distingue por el **nombre** de la operación. Las consultas están en `src/graphql/operaciones.js`.

| Operación | Variable | Campos que devuelve |
|---|---|---|
| `ObtenerVuelos` | `destinoId` | `id`, `aerolinea`, `origen`, `fechaSalida`, `fechaRegreso`, `precio`, `asientosDisponibles` |
| `ObtenerHoteles` | `destinoId` | `id`, `nombre`, `estrellas`, `precioNoche`, `disponibleDesde`, `disponibleHasta`, `habitacionesDisponibles` |

Las dos consultas son independientes: cada una tiene su propia carga y su propio error, y se reintenta por separado. Si fallan los vuelos, los hoteles se siguen mostrando.

## Manejo de estados

Cada consulta puede estar en cuatro situaciones, y cada una tiene su propio aviso:

| Situación | Componente |
|---|---|
| Cargando | `Cargando` |
| Falló (sin conexión, error del servidor, otro error) | `MensajeError`, con botón **Reintentar** |
| El recurso no existe (404) | Página `NoEncontrada` |
| Respondió bien, pero sin resultados | `EstadoVacio` |

Los datos de REST los pide el hook `useFetch` (`src/hooks/useFetch.js`), que concentra los `useState` y el `useEffect`. Hace cuatro cosas:

- **Cancela la petición anterior** (`AbortController`) cuando cambia la dirección, para que una respuesta atrasada no reemplace a la actual.
- **Borra los datos anteriores** al cambiar de dirección.
- **Reintenta sin recargar la aplicación**.
- **Distingue** la falta de conexión, el recurso inexistente y el error del servidor.

Los datos de GraphQL los pide `useQuery` de Apollo Client, que ofrece su propio manejo de carga, error y reintento (`refetch`). Los errores de Apollo se traducen con `src/graphql/mensajeDeError.js`.

**Todos los mensajes de error** están en `src/data/mensajesError.js`, en español, y la función `src/util/mensajePorEstado.js` arma el texto a partir del código HTTP (por ejemplo, `Error 500: El servidor tuvo un problema...`). El mock y los dos hooks usan la misma tabla, así que REST y GraphQL fallan con los mismos mensajes.

## Caché

- **REST:** no usa caché propio. Cada visita vuelve a pedir los datos, para no mostrar información desactualizada.
- **GraphQL:** usa el `InMemoryCache` de Apollo, que guarda cada consulta con sus variables hasta recargar la página. Al volver a un destino ya visitado, los vuelos y hoteles aparecen al instante.

## Estructura del proyecto

```
src/
  components/
    atoms/        Boton, Etiqueta
    molecules/    DestinoCard, VueloCard, HotelCard, Buscador,
                  Cargando, MensajeError, EstadoVacio
    organisms/    Navigation, Footer, SeccionVuelos, SeccionHoteles
  pages/          Inicio, Destinos, DetalleDestino, Contacto, Pruebas, NoEncontrada
  graphql/        client.js, endpoint.js, operaciones.js, mensajeDeError.js
  mocks/          db.json, handlers.js, browser.js
  hooks/          useFetch.js
  data/           rutas.js, contacto.js, presentacion.js,
                  mensajesError.js, escenariosPrueba.js
  util/           formatearPrecio.js, formatearFecha.js,
                  normalizarTexto.js, mensajePorEstado.js
public/
  destinos/       Fotos de los destinos
  mockServiceWorker.js
```

Los textos y listas que se repiten (menú, contacto, mensajes de error) viven en `data`, y la barra, el pie y las páginas leen de ahí, para que nunca queden distintos.

## Diseño

### Atomic Design

Los componentes se organizan por nivel de complejidad, de lo más simple a lo más completo. Cada nivel se arma con piezas del nivel anterior.

| Nivel | Qué es | Componentes |
|---|---|---|
| **Átomos** | Elementos mínimos, que no contienen otros componentes | `Boton`, `Etiqueta` |
| **Moléculas** | Combinan átomos para cumplir una función | `DestinoCard`, `VueloCard`, `HotelCard`, `Buscador`, `Cargando`, `MensajeError`, `EstadoVacio` |
| **Organismos** | Secciones completas, hechas de moléculas | `Navigation`, `Footer`, `SeccionVuelos`, `SeccionHoteles` |
| **Plantilla** | Estructura común de todas las páginas | `App.jsx`: barra, contenido y pie |
| **Páginas** | Una plantilla con datos reales | `Inicio`, `Destinos`, `DetalleDestino`, `Contacto`, `Pruebas`, `NoEncontrada` |

Ejemplos de cómo se componen:

- `MensajeError` (molécula) usa el átomo `Boton` para el reintento.
- `DestinoCard`, `VueloCard` y `HotelCard` usan el átomo `Etiqueta` para el país, la disponibilidad y las estrellas.
- `SeccionVuelos` (organismo) junta `VueloCard`, `Cargando`, `MensajeError` y `EstadoVacio`, y decide cuál mostrar según el estado de la consulta.

**Reutilización:** `Boton` se usa en el inicio, el buscador, los avisos de error y de lista vacía y la página 404. `Etiqueta` se usa en las tres tarjetas y en el detalle del destino. `Cargando`, `MensajeError` y `EstadoVacio` se usan en todas las páginas que consultan datos, y por eso ninguna repite su propio aviso.

### Diseño visual

- **Colores:** definidos una sola vez en `src/index.css`, dentro de `@theme`, y usados como clases de Tailwind (`bg-oceano`, `text-profundo`, `bg-dorado`, `bg-cielo`). Azul océano para la barra, el pie y los botones secundarios, y dorado para los botones principales, que viene del logo.
- **Contraste:** el texto sobre fondos azules es blanco, y sobre el dorado es azul profundo, nunca blanco, para que se lea bien.
- **Tipografía:** Nunito, de Google Fonts, que combina con las letras redondeadas del logo.
- **Responsivo:** las grillas cambian de una columna en celular a dos en tableta y cuatro en escritorio (`sm:`, `md:`, `lg:` de Tailwind), y la barra se convierte en un menú desplegable en pantallas pequeñas.
- **Accesibilidad:** las imágenes llevan texto alternativo, los avisos usan `role="status"` o `role="alert"`, el campo del buscador tiene su etiqueta, y los símbolos decorativos están ocultos para los lectores de pantalla.

## Decisiones de diseño técnico

- **Apollo Client 4.** `ApolloProvider` y `useQuery` se importan desde `@apollo/client/react`. Esta versión agrega siempre el campo `__typename` a las consultas, así que las respuestas del mock lo incluyen.
- **Un 404 no es un error de servidor.** Se muestra la página de "no encontrada", mientras que un 5xx muestra el recuadro de error con reintento.
- **Una búsqueda sin resultados no es un 404.** La API responde `200` con una lista vacía, y la interfaz muestra un aviso que nombra lo buscado.

## Datos de ejemplo

Los destinos y sus atracciones son reales, pero los precios, fechas y disponibilidad son inventados, y los hoteles son ficticios. Los nombres de las aerolíneas son reales, pero los vuelos no existen. Los datos están en `src/mocks/db.json`.

## Pruebas

La aplicación se probó en distintos navegadores y tamaños de pantalla (escritorio, tableta y móvil). Las evidencias se entregan en un documento PDF aparte.

La ruta `/pruebas`, que no aparece en el menú, permite provocar cada situación de la API simulada: carga lenta, error 500, reintento, 404, lista vacía y falta de conexión.

## Publicación

El sitio está publicado en GitHub Pages: https://jorgegh7.github.io/frontend_2/Semana_5/

- `vite.config.js` define `base: '/frontend_2/Semana_5/'` para la compilación y la vista previa, y deja el desarrollo en la raíz.
- La API simulada (MSW) se enciende también en la versión publicada, porque GitHub Pages no tiene servidor. El service worker, el `basename` del router y las direcciones de la API (`src/data/api.js` y `src/graphql/endpoint.js`) toman la ruta de `import.meta.env.BASE_URL`.
- Las fotos de los destinos pasan por `src/util/rutaImagen.js`, que antepone esa ruta.
- GitHub Pages no conoce las rutas internas de la aplicación, así que se publica una copia de `index.html` como `404.html` en la raíz del sitio, y recargar cualquier página funciona.

## Autor

Jorge Gallardo Heck, Estudiante de Analista Programador Computacional, Duoc UC Online.