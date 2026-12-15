import { getInfo, getBooks, createBook } from "./router.js";
import { sendJson } from "./utils.js";

export async function handleRoute(req, res) {
    if (req.url == "/") {
        getInfo(req, res);
    } else if (req.method == "GET" && req.url == "/api/books") {
        getBooks(req, res);
    } else if (req.method == "POST" && req.url == "/api/books") {
        createBook(req, res);
    } else {
        sendJson(res, 200, "Hello world");
    }
}