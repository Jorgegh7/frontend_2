import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Etiqueta from "./Etiqueta";

describe('Etiqueta', () => {
    it('muestra su texto', () => {
        render(<Etiqueta>Chile</Etiqueta>)

        expect(screen.getByText('Chile')).toBeInTheDocument()
    })

    it('usa el tono celeste cuando no se indica otro ', () => {
        render(<Etiqueta>Chile</Etiqueta>)

        expect(screen.getByText('Chile')).toHaveClass('bg-cielo')
    })

    it('cambia de color según el tono', () => {
        render(
            <>
                <Etiqueta tono="dorado">Destacado</Etiqueta>
                <Etiqueta tono="agotado">Agotado</Etiqueta>
            </>,
        )

        expect(screen.getByText('Destacado')).toHaveClass('bg-dorado')
        expect(screen.getByText('Agotado')).toHaveClass('bg-red-100')
    })
})
