import { sendJson } from "./utils.js";

export async function getInfo(req, res) {
    sendJson(res,200,{"name": "Akhynbay Dias","group": "SE-2533","variant": 1,"resource": "books","endpoints": [{"method": "GET", "path": "/"},{"method": "GET", "path": "/api/books"},{"method": "GET", "path": "/api/books/:id"},{"method": "POST", "path": "/api/books"},{"method": "PUT", "path": "/api/books/:id"},{"method": "PATCH", "path": "/api/books/:id"},{"method": "DELETE", "path": "/api/books/:id"}]});
}