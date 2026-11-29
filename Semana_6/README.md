# Pruebas unitarias: Destino Fácil

Pruebas automatizadas de la aplicación **Destino Fácil**, la agencia de viajes de la Semana 5 (React, API REST y GraphQL simuladas). Actividad formativa de la Semana 6, Desarrollo Frontend II (PFY2202), Duoc UC.

- Basado en el proyecto de la Semana 5: https://github.com/Jorgegh7/frontend_2/tree/main/Semana_5

## Resultado

| Métrica | Cobertura | Meta de la actividad |
|---|---|---|
| Sentencias (Stmts) | 65,96 % | 50 % |
| Funciones (Funcs) | 66,17 % | 50 % |
| Líneas (Lines) | 66,66 % | 50 % |
| Ramas (Branch) | 60,29 % | No se exige |

La meta de 50 % está escrita en la configuración (`thresholds` en `vite.config.js`): si la cobertura baja de ese valor en sentencias, funciones o líneas, `npm run test:coverage` falla.

## Herramientas

| Herramienta | Para qué se usa |
|---|---|
| **Vitest** | Ejecuta las pruebas y mide la cobertura (proveedor `v8`) |
| **React Testing Library** | Dibuja los componentes y los busca como lo haría una persona (por rol, etiqueta o texto) |
| **user-event** | Simula escribir y hacer clic |
| **jest-dom** | Agrega comprobaciones como `toBeInTheDocument()` y `toHaveAttribute()` |
| **jsdom** | El navegador simulado donde se dibujan los componentes |
| **MSW** (`msw/node`) | Responde las peticiones a la API REST y a GraphQL, con los mismos manejadores de la aplicación |

## Cómo ejecutarlas

```bash
npm install
npm test                 # ejecuta todas las pruebas una vez
npm run test:coverage    # pruebas y reporte de cobertura
```

## Qué se prueba

Hay 63 pruebas repartidas en 21 archivos, siguiendo la misma organización de la aplicación (Atomic Design):

| Capa | Qué se prueba |
|---|---|
| **util** | Formato de precio y de fecha, normalización de texto, mensajes de error por código y ruta de imágenes |
| **Átomos** | `Boton` (texto) y `Etiqueta` (texto y colores) |
| **Moléculas** | `Cargando`, `MensajeError` (botón Reintentar), `EstadoVacio`, `Buscador` (escribir y enviar), `DestinoCard`, `VueloCard` y `HotelCard` (disponibilidad, bordes y textos) |
| **Organismos** | `Navigation` (enlace activo y menú del celular), `Footer`, `SeccionVuelos` y `SeccionHoteles` (los cuatro estados: datos, carga, error y vacío) |
| **Hook** | `useFetch`: estado inicial, datos, 404, 500, sin conexión, formato inválido, reintento y cambio de dirección |
| **API simulada** | Los manejadores de MSW: lista, búsqueda, destino por id, errores y las consultas de vuelos y hoteles de GraphQL |
| **Página** | `Destinos`: carga, tarjetas, buscador, lista vacía, error 500, error 404 y reintento. Es el flujo completo de datos, desde la API simulada hasta la pantalla |

### Pendiente

Quedan pendientes las pruebas de `Inicio`, `DetalleDestino`, `Contacto`, `NoEncontrada`, `Pruebas`, `App.jsx` y los archivos de Apollo (`client.js`, `mensajeDeError.js` y `operaciones.js`). 

## MSW en las pruebas

- `src/test/servidor.js` crea el servidor con los **mismos manejadores** que usa la aplicación (`src/mocks/handlers.js`). Así, las pruebas usan las mismas respuestas simuladas para REST y GraphQL.
- `src/test/setup.js` lo enciende antes de las pruebas, restablece sus cambios después de cada una y lo apaga al final. Con `onUnhandledRequest: 'error'`, una petición sin manejador hace fallar la prueba en lugar de pasar sin que nadie lo note.
- Para simular situaciones que los datos normales no producen (un error 500, una lista vacía), cada prueba cambia la respuesta de la API solo para ella con `server.use(...)`.
- El retraso artificial de un segundo que tiene la API en la aplicación vale 0 durante las pruebas (`RETARDO_MS` en `src/data/api.js`), para que sean rápidas.

## Organización

```
src/
  util/           formatearPrecio.js y formatearPrecio.test.js, ...
  components/     Boton.jsx y Boton.test.jsx, ...
  hooks/          useFetch.js y useFetch.test.jsx
  mocks/          handlers.js y handlers.test.js
  pages/          Destinos.jsx y Destinos.test.jsx
  test/
    setup.js      Preparación común: jest-dom y servidor de MSW
    servidor.js   El servidor de MSW para las pruebas
```

- Cada prueba está **junto al archivo que prueba** (`NombreDelArchivo.test.js` o `.test.jsx`).
- Los componentes se buscan **como los usaría una persona** (por rol, etiqueta o texto), y no por clases o estructura interna.

## Autor

Jorge Gallardo Heck, estudiante de Analista Programador Computacional, Duoc UC Online.