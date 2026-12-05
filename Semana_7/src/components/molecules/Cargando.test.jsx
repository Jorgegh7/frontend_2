import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Cargando from './Cargando'

describe('Cargando', () => {

    it('muestra "Cargando..." cuando no recibe texto', () => {
        render(<Cargando />)

        expect(screen.getByRole('status')).toHaveTextContent('Cargando...')
    })

    it('muestra el texto que recibe', () => {
        render(<Cargando texto="Cargando destinos..." />)

        expect(screen.getByRole('status')).toHaveTextContent('Cargando destinos...')
    })
})