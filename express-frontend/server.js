const express = require('express')
const path = require('path')
const { createProxyMiddleware } = require('http-proxy-middleware')
const proxyConfig = require('./proxy-config')


const app = express()
const PORT = process.env.PORT || 3000


// Proxy /api requests to Flask backend
app.use('/api', createProxyMiddleware({
target: proxyConfig.target,
changeOrigin: proxyConfig.changeOrigin,
pathRewrite: { '^/api': '/api' }
}))


// Serve static frontend
app.use(express.static(path.join(__dirname, 'public')))


// SPA fallback
app.get('*', (req, res) => {
res.sendFile(path.join(__dirname, 'public', 'index.html'))
})


app.listen(PORT, () => {
console.log(`Express server listening on http://localhost:${PORT}`)
})