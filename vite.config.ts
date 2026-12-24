import {copyFileSync,readFileSync} from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import {defineConfig} from 'vite'
import {VitePWA} from 'vite-plugin-pwa'
export default defineConfig({
  plugins: [react(),tailwindcss(),VitePWA({
    registerType:'autoUpdate',manifest:false,
    workbox:{
      globIgnores:['404.html','textos/**','**/folios/**','libretas/**'],
      runtimeCaching:[
        // Cubiertas del cuaderno: solo se guarda el color que cada quien usa.
        {urlPattern:/\/libretas\/.+\.(webp|json)$/,handler:'StaleWhileRevalidate',options:{cacheName:'beit-libretas-v1',expiration:{maxEntries:130},cacheableResponse:{statuses:[200]}}},{urlPattern:/\/textos\/.+\.json$/,handler:'StaleWhileRevalidate',options:{cacheName:'beit-textos-v1',expiration:{maxEntries:500},cacheableResponse:{statuses:[200]}}},{urlPattern:/\/folios\/.+\.(webp|json)$/,handler:'StaleWhileRevalidate',options:{cacheName:'beit-lecturas-v4',expiration:{maxEntries:55,maxAgeSeconds:604800},cacheableResponse:{statuses:[200]}}},
        // Pasajes ya abiertos en la Sala: disponibles sin conexión durante un mes.
        {urlPattern:/^https:\/\/www\.sefaria\.org\/api\/(v3\/texts|calendars)/,handler:'StaleWhileRevalidate',options:{cacheName:'beit-sala-v1',expiration:{maxEntries:300,maxAgeSeconds:2592000},cacheableResponse:{statuses:[200]}}}],
      globPatterns:['muestras/*.pdf','**/*.{js,css,html,svg,woff2,png,jpg,webp,json}'],
      navigateFallback:'/index.html',
      navigateFallbackDenylist:[/^\/(textos|libretas|pdfs|folios|portadas|clases|muestras|vissual-assets|assets)\//],
      cleanupOutdatedCaches:true,
    }
  }),{name:'pagina-404',apply:'build',closeBundle(){copyFileSync('dist/index.html','dist/404.html')}}],
  build:{rollupOptions:{output:{manualChunks:{animacion:['motion/react'],lector:['react-router-dom','react-helmet-async']}}}},
  // `npm run preview` prueba el sitio con las mismas cabeceras de seguridad de Vercel.
  preview:{headers:Object.fromEntries((JSON.parse(readFileSync('vercel.json','utf8')).headers[0].headers as {key:string,value:string}[]).map(h=>[h.key,h.value.replace('; upgrade-insecure-requests','')]))},
  server:{hmr:process.env.DISABLE_HMR!=='true'}
})
