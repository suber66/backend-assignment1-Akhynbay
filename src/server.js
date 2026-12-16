import http from 'node:http';
import { handleRoute } from './handlers.js';

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    const now = new Date().toISOString();
    const start = Date.now();
    res.on('finish', () => {
        console.log(`[${now}] ${req.method} ${req.url} ${res.statusCode} - ${Date.now() - start}ms`)
    })
    await handleRoute(req, res);
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});