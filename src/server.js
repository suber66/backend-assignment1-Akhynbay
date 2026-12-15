import http from 'node:http';
import { handleRoute } from './handlers.js';

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    handleRoute(req, res);
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});