import { getInfo, getBooks, createBook, getBookById, deleteBook, replaceBook, updateBook } from "./router.js";
import { sendJson, sendNotAllowed } from "./utils.js";

export async function handleRoute(req, res) {
    const url = new URL(req.url, `http://localhost`);
    const path = url.pathname;
    const method = req.method;
    
    if (path == "/") {
        if (method == "GET") {
            return getInfo(req, res);
        }
        return sendNotAllowed(res, "GET");
    } 
    if (path == "/api/books") {
        if (method == "GET") {
            const author = url.searchParams.get("author");
            return getBooks(req, res, author);
        }
        if (method == "POST") {
            return createBook(req, res);
        }
        return sendNotAllowed(res,["GET", "POST"]);
    }
    const idRegex = /^\/api\/books\/([0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/i;
    const match = path.match(idRegex);
    if (match) {
        if (method == "GET") {
            return getBookById(req, res, match[1]);
        }
        if (method == "DELETE") {
            return deleteBook(req, res, match[1]);
        }
        if (method == "PUT") {
            return replaceBook(req, res, match[1]);
        }
        if (method == "PATCH") {
            return updateBook(req, res, match[1]);
        }
        return sendNotAllowed(res,["GET","DELETE","PUT","PATCH"]);
    }
    sendJson(res, 404, {error: "Route not found"});
}