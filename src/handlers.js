import { getInfo, getBooks, createBook, getBookById, deleteBook, replaceBook, updateBook } from "./router.js";
import { sendJson } from "./utils.js";

export async function handleRoute(req, res) {
    const url = new URL(req.url, `http://localhost`);
    const path = url.pathname;
    const method = req.method;
    
    if (method == "GET" && path == "/") {
        return getInfo(req, res);
    } 
    if (method == "GET" && path == "/api/books") {
        const author = url.searchParams.get("author").toLowerCase();
        return getBooks(req, res, author);
    }
    if (method == "POST" && path == "/api/books") {
        return createBook(req, res);
    }
    const idRegex = /^\/api\/books\/([0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/i;
    const match = path.match(idRegex);
    if (method == "GET" && match) {
        return getBookById(req, res, match[1]);
    }
    if (method == "DELETE" && match) {
        return deleteBook(req, res, match[1]);
    }
    if (method == "PUT" && match) {
        return replaceBook(req, res, match[1]);
    }
    if (method == "PATCH" && match) {
        return updateBook(req, res, match[1]);
    }

    sendJson(res, 404, {error: "Route not found"});
}