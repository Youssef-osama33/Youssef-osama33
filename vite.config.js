import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

const serveRootStats = () => ({
  name: 'serve-root-github-stats',
  configureServer(server) {
    server.middlewares.use('/Youssef-osama33/github-stats', (req, res, next) => {
      const fileName = path.basename((req.url || '').split('?')[0])
      const filePath = path.resolve('github-stats', fileName)
      if (fileName.endsWith('.svg') && fs.existsSync(filePath)) {
        res.setHeader('Content-Type', 'image/svg+xml')
        fs.createReadStream(filePath).pipe(res)
        return
      }
      next()
    })
  },
})

export default defineConfig({
  plugins: [react(), serveRootStats()],
  base: '/Youssef-osama33/',
})
