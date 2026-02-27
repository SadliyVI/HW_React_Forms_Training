import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'


const repoName = "HW_React_Forms_Training";

export default defineConfig({
  plugins: [react()],
  base: `/${repoName}/`
})
