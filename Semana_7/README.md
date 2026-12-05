# Pruebas unitarias y E2E: Destino Fácil

Pruebas automatizadas de la aplicación **Destino Fácil**, la agencia de viajes de la Semana 5 (React, API REST y GraphQL simuladas). Actividad formativa de la Semana 7, "Garantizando la calidad en componentes frontend", Desarrollo Frontend II (PFY2202), Duoc UC.

- Código fuente de esta entrega: https://github.com/Jorgegh7/frontend_2/tree/main/Semana_7
- Basado en el proyecto de la Semana 6 (pruebas unitarias): https://github.com/Jorgegh7/frontend_2/tree/main/Semana_6

## Publicación

Esta entrega **no modifica GitHub Pages**: solo agrega pruebas y unos atributos `data-cy` que no cambian nada de lo que ve el usuario. El sitio publicado sigue siendo el de la Semana 5: https://jorgegh7.github.io/frontend_2/Semana_5/

## Resultado

| Tipo de prueba | Resultado |
|---|---|
| Unitarias (Vitest) | 100 pruebas en 29 archivos, todas pasan |
| E2E (Cypress) | 6 pruebas en 5 archivos, todas pasan |

Cobertura de las pruebas unitarias:

| Métrica | Cobertura | Meta de la actividad |
|---|---|---|
| Sentencias (Stmts) | 94,24 % | 60 % |
| Funciones (Funcs) | 94,11 % | 60 % |
| Líneas (Lines) | 93,88 % | 60 % |
| Ramas (Branch) | 90,19 % | No se exige |

## Herramientas

| Herramienta | Para qué se usa |
|---|---|
| **Vitest** | Ejecuta las pruebas unitarias y mide la cobertura (proveedor `v8`) |
| **React Testing Library** | Dibuja los componentes y los busca como lo haría una persona (por rol, etiqueta o texto) |
| **user-event** | Simula escribir y hacer clic |
| **jest-dom** | Agrega comprobaciones como `toBeInTheDocument()` y `toHaveAttribute()` |
| **jsdom** | El navegador simulado donde se dibujan los componentes en las pruebas unitarias |
| **MSW** (`msw/node`) | Responde las peticiones a la API REST y a GraphQL en las pruebas unitarias, con los mismos manejadores de la aplicación |
| **Cypress** | Pruebas E2E: abre la aplicación en un navegador real y simula a una persona usándola |

## Cómo ejecutarlas

### Pruebas unitarias

```bash
npm install
npm test                 # ejecuta todas las pruebas una vez
npm run test:coverage    # pruebas y reporte de cobertura
```

El reporte se muestra en la terminal y también se guarda como página navegable en `coverage/index.html`, donde se ve línea por línea qué código se ejecutó. La carpeta `coverage` no se sube al repositorio: se genera al ejecutar el comando.

Para ejecutar solo un archivo: `npm test -- Destinos`.

### Pruebas E2E

Cypress necesita la aplicación andando, así que se usan **dos terminales**:

```bash
# Terminal 1: la aplicación (con la API simulada de MSW)
npm run dev

# Terminal 2: las pruebas E2E
npm run test:e2e         # las ejecuta en la terminal, sin abrir ventanas
npm run test:e2e:open    # abre la ventana de Cypress para verlas paso a paso
```

Para ejecutar solo una prueba: `npx cypress run --spec cypress/e2e/buscar.cy.js`.

## Pruebas E2E

Hay 6 pruebas en 5 archivos, dentro de `cypress/e2e`. Cada una sigue **un recorrido de una persona** y parte desde cero, así que son independientes entre sí.

| Archivo | Flujo que cubre |
|---|---|
| `explorar.cy.js` | Desde el inicio, el botón "Ver destinos" lleva a `/destinos` y se ven las 4 tarjetas |
| `buscar.cy.js` | Buscar `rio` deja un solo destino y la búsqueda queda en la dirección (`?q=rio`); buscar `xyz` muestra el aviso de lista vacía; el enlace "Ver todos los destinos" vuelve a mostrar las 4 tarjetas |
| `detalle.cy.js` | Desde la tarjeta de Río de Janeiro se llega a su ficha con vuelos y hoteles (GraphQL), que incluye un hotel "Agotado"; el enlace "Volver a destinos" regresa a la lista |
| `navegacion.cy.js` | Cada enlace del menú (Destinos, Contacto, Inicio) lleva a su página y marca la opción activa |
| `pagina-no-encontrada.cy.js` | Dos pruebas: una dirección inexistente y un destino inexistente muestran "Página no encontrada", y sus botones llevan al inicio y a la lista de destinos |

### Cómo están escritas

- Los elementos se buscan con atributos **`data-cy`** (por ejemplo `data-cy="tarjeta-destino"`), que solo sirven para las pruebas. No se rompen si cambia un texto o un estilo.
- Los selectores se declaran como **constantes** al inicio de cada archivo.
- Cypress espera por sí mismo a que aparezcan los elementos (`should`), sin pausas fijas, así que las pruebas no dependen del retraso de la API simulada.
- La configuración está en `cypress.config.js` (`baseUrl` en `http://localhost:5173` y búsqueda de pruebas en `cypress/e2e/**/*.cy.js`).

## Qué se prueba (unitarias)

Hay 100 pruebas repartidas en 29 archivos, siguiendo la misma organización de la aplicación (Atomic Design):

| Capa | Qué se prueba |
|---|---|
| **util** | Formato de precio y de fecha, normalización de texto, mensajes de error por código y ruta de imágenes |
| **Átomos** | `Boton` (botón y versión enlace) y `Etiqueta` (texto y colores) |
| **Moléculas** | `Cargando`, `MensajeError` (botón Reintentar), `EstadoVacio`, `Buscador` (escribir y enviar), `DestinoCard`, `VueloCard` y `HotelCard` (disponibilidad, bordes y textos) |
| **Organismos** | `Navigation` (enlace activo, apertura y cierre del menú del celular), `Footer`, `SeccionVuelos` y `SeccionHoteles` (los cuatro estados: datos, carga, error y vacío) |
| **Hook** | `useFetch`: estado inicial, datos, 404, 500, sin conexión, formato inválido, reintento y cambio de dirección |
| **API simulada** | Los manejadores de MSW: lista, búsqueda, destino por id, errores y las consultas de vuelos y hoteles de GraphQL |
| **GraphQL** | El cliente de Apollo con consultas reales a la API simulada, y la traducción de cada tipo de error (HTTP, formato inválido, errores de GraphQL, sin conexión) a un mensaje en español |
| **Páginas** | `Inicio`, `Destinos`, `DetalleDestino` (ficha, 404, error 500 y reintento), `Contacto`, `NoEncontrada`, `Pruebas` y `App` (una prueba por ruta, más el cambio de página desde el menú) |


## MSW en las pruebas unitarias

- `src/test/servidor.js` crea el servidor con los **mismos manejadores** que usa la aplicación (`src/mocks/handlers.js`). Así, las pruebas usan las mismas respuestas simuladas para REST y GraphQL.
- `src/test/setup.js` lo enciende antes de las pruebas, restablece sus cambios después de cada una y lo apaga al final. Con `onUnhandledRequest: 'error'`, una petición sin manejador hace fallar la prueba en lugar de pasar sin que nadie lo note.
- Para simular situaciones que los datos normales no producen (un error 500, una lista vacía), cada prueba cambia la respuesta de la API solo para ella con `server.use(...)`.
- El retraso artificial de un segundo que tiene la API en la aplicación vale 0 durante las pruebas (`RETARDO_MS` en `src/data/api.js`), para que sean rápidas.

## Organización

```
cypress/
  e2e/            explorar.cy.js, buscar.cy.js, detalle.cy.js, ...
cypress.config.js
src/
  util/           formatearPrecio.js y formatearPrecio.test.js, ...
  components/     Boton.jsx y Boton.test.jsx, ...
  graphql/        client.js y client.test.js, mensajeDeError.js, ...
  hooks/          useFetch.js y useFetch.test.jsx
  mocks/          handlers.js y handlers.test.js
  pages/          Destinos.jsx y Destinos.test.jsx, ...
  test/
    setup.js      Preparación común: jest-dom y servidor de MSW
    servidor.js   El servidor de MSW para las pruebas
```

- Cada prueba unitaria está **junto al archivo que prueba** (`NombreDelArchivo.test.js` o `.test.jsx`).
- Los títulos de `describe` y de `it` están escritos en español, como frases de lo que debe ocurrir.
- Los componentes se buscan **como los usaría una persona** (por rol, etiqueta o texto), y no por clases o estructura interna.
- Las funciones auxiliares de cada archivo (`dibujarPagina`, `dibujarVuelo`, `respuestaDestinos`) evitan repetir la preparación.

## Autor

Jorge Gallardo Heck, estudiante de Analista Programador Computacional, Duoc UC Online.