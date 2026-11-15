import { http, HttpResponse, delay } from 'msw'
import db from './db.json'

export const handlers = [
    http.get('/api/categorias', async ({ request }) => {
        await delay(1000)

        const url = new URL(request.url)
        const error = url.searchParams.get('error')

        if (error === '404') {
            return HttpResponse.json({ message: 'Not Found' }, { status: 404 })
        }
        if (error === '500') {
            return HttpResponse.json({ message: 'Internal Server Error' }, { status: 500 })
        }

        return HttpResponse.json(db.categorias)
    }),

    http.get('/api/categorias/:id', async ({ params }) => {
        await delay(1000)

        const categoria = db.categorias.find((item) => String(item.id) === params.id)

        if (!categoria) {
            return HttpResponse.json({ message: 'Not Found' }, { status: 404 })
        }

        return HttpResponse.json(categoria)
    }),

    http.get('/api/libros', async ({ request }) => {
        await delay(1000)

        const url = new URL(request.url)
        const categoriaId = url.searchParams.get('categoriaId')
        const destacado = url.searchParams.get('destacado')

        let libros = db.libros

        if (categoriaId !== null) {
            libros = libros.filter((libro) => String(libro.categoriaId) === categoriaId)
        }

        if (destacado === 'true') {
            libros = libros.filter((libro) => libro.destacado === true)
        }

        return HttpResponse.json(libros)
    }),

    http.get('/api/libros/:id', async ({ params }) => {
        await delay(1000)

        const libro = db.libros.find((item) => String(item.id) === params.id)

        if (!libro) {
            return HttpResponse.json({ message: 'Not Found' }, { status: 404 })
        }

        return HttpResponse.json(libro)
    }),
]