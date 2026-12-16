import http from 'node:http';
import { handleRoute } from './handlers.js';
import { sendJson } from './utils.js';

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    const now = new Date().toISOString();
    const start = Date.now();
    res.on('finish', () => {
        console.log(`[${now}] ${req.method} ${req.url} ${res.statusCode} - ${Date.now() - start}ms`)
    })
    try {
        await handleRoute(req, res);
    } catch (err) {
        const status = err.statusCode || 500;
        const message = err.message || "Unexpected error";
        sendJson(res,status,{error: message});
    }
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});