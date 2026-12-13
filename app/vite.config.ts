import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Puertos propios (5173/5174 restaurante, 5180 maqueta)
export default defineConfig({
  // GitHub Pages sirve el sitio en /<repo>/: el workflow pasa VITE_BASE; en local queda '/'
  base: process.env.VITE_BASE || '/',
  plugins: [react(), tailwindcss()],
  server: { port: 5190, strictPort: true },
  preview: { port: 5191, strictPort: true },
})
