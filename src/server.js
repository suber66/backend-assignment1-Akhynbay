import http from 'node:http';

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    if (req.url == "/") {
        res.end(JSON.stringify({"name": "Akhynbay Dias","group": "SE-2533","variant": 1,"resource": "books","endpoints": [{"method": "GET", "path": "/"},{"method": "GET", "path": "/api/books"},{"method": "GET", "path": "/api/books/:id"},{"method": "POST", "path": "/api/books"},{"method": "PUT", "path": "/api/books/:id"},{"method": "PATCH", "path": "/api/books/:id"},{"method": "DELETE", "path": "/api/books/:id"}]}));
    } else {
        res.end('Hello World');
    }
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});