import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const base = process.env.VITE_BASE_PATH || '/gjzc/'

export default defineConfig({
  base,
  plugins: [react()],
})
