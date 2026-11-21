import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  // Publicado en gh-pages, el sitio vive bajo /frontend_2/.
  // La compilación y la vista previa usan la subcarpeta (modo production);
  // el desarrollo se queda en la raíz, para no cambiar cómo trabajas.
  base: mode === 'production' ? '/frontend_2/Semana_5/' : '/',
}))