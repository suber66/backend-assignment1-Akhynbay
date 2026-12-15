import { parseBody, sendJson } from "./utils.js";
import { readFile, writeFile } from "./storage.js";

export async function getInfo(req, res) {
    sendJson(res,200,{"name": "Akhynbay Dias","group": "SE-2533","variant": 1,"resource": "books","endpoints": [{"method": "GET", "path": "/"},{"method": "GET", "path": "/api/books"},{"method": "GET", "path": "/api/books/:id"},{"method": "POST", "path": "/api/books"},{"method": "PUT", "path": "/api/books/:id"},{"method": "PATCH", "path": "/api/books/:id"},{"method": "DELETE", "path": "/api/books/:id"}]});
}

export async function getBooks(req, res) {
    const books = await readFile();
    sendJson(res,200,books);
}

export async function createBook(req, res) {
    const body = await parseBody(req);
    const book = {tittle: body.tittle, author: body.author};
    const books = await readFile();
    books.push(book);
    await writeFile(books);
    sendJson(res,201,book);
}