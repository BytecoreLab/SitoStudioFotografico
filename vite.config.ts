/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Vitest (npm run test): stesso Vite del sito, ma dentro un browser finto (jsdom)
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    // Solo i test di Vitest dentro src: i test di Playwright (ultima fase) staranno altrove
    include: ['src/**/*.test.{ts,tsx}'],
    // Prima di ogni test azzera il conteggio delle chiamate dei mock (vi.fn)
    clearMocks: true,
    // Di solito Vitest sostituisce i file CSS con una stringa vuota (nei test non servono).
    // Token e font invece si leggono come testo (import '...css?raw') per controllarne
    // contrasti e indirizzi: per questi due file Vitest deve leggere il contenuto vero.
    css: { include: [/src[\\/]styles[\\/](tokens|fonts)\.css/] },
  },
})
