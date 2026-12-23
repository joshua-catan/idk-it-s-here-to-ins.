import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  optimizeDeps: { include: ['onnxruntime-web/wasm', '@huggingface/tokenizers'] },
  worker: { format: 'es' },
  server: { fs: { deny: ['**/.env', '**/.env.*', '**/*.{crt,pem}', '**/.git/**', '**/.models/**'] } },
  plugins: [react(), tailwindcss()],
})
