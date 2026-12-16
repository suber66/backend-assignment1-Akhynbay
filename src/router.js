import { parseBody, sendJson } from "./utils.js";
import { readFile, writeFile } from "./storage.js";
import { validate } from "./validate.js";

export async function getInfo(req, res) {
    sendJson(res,200,{"name": "Akhynbay Dias","group": "SE-2533","variant": 1,"resource": "books","endpoints": [{"method": "GET", "path": "/"},{"method": "GET", "path": "/api/books"},{"method": "GET", "path": "/api/books/:id"},{"method": "POST", "path": "/api/books"},{"method": "PUT", "path": "/api/books/:id"},{"method": "PATCH", "path": "/api/books/:id"},{"method": "DELETE", "path": "/api/books/:id"}]});
}

export async function getBooks(req, res, author = null) {
    const books = await readFile();
    if (author != null) {
        const filteredBooks = books.filter((obj) => obj.author.toLowerCase() === author.toLowerCase());
        return sendJson(res,200,filteredBooks);
    }
    sendJson(res,200,books);
}

export async function getBookById(req, res, id) {
    const books = await readFile();
    const book = books.find((obj) => obj.id === id);
    if (!book) {
        return sendJson(res, 404, {error: "Book not found"});
    }
    sendJson(res,200,book);
}

export async function createBook(req, res) {
    const body = await parseBody(req);
    const errs = validate(body, true);
    if (errs.length > 0) {
        return sendJson(res,400,{error: "Validate error", details: errs});
    }
    const now = new Date().toISOString();
    const bookId = crypto.randomUUID();
    const book = {id: bookId, createdAt: now, updatedAt: now, tittle: body.tittle, author: body.author, year: body.year ?? null, isRead: body.isRead ?? false};
    const books = await readFile();
    books.push(book);
    await writeFile(books);
    sendJson(res,201,book,bookId);
}

export async function replaceBook(req, res, id) {
    const body = await parseBody(req);
    const errs = validate(body, true);
    if (errs.length > 0) {
        return sendJson(res,400,{error: "Validate error", details: errs});
    }
    const now = new Date().toISOString();
    const books = await readFile();
    const newBooks = books.filter((obj) => obj.id !== id);
    const book = {id: id, createdAt: now, updatedAt: now, tittle: body.tittle, author: body.author, year: body.year ?? null, isRead: body.isRead ?? false};
    newBooks.push(book);
    await writeFile(newBooks);
    sendJson(res,200,book);
}

export async function updateBook(req, res, id) {
    const body = await parseBody(req);
    const errs = validate(body, false);
    if (errs.length > 0) {
        return sendJson(res,400,{error: "Validate error", details: errs});
    }
    const now = new Date().toISOString();
    const books = await readFile();
    const book = books.find((obj) => obj.id === id);
    Object.assign(book, body, {updatedAt: now});
    await writeFile(books);
    sendJson(res,200,book);
}

export async function deleteBook(req, res, id) {
    const books = await readFile();
    const newBooks = books.filter((obj) => obj.id !== id);
    await writeFile(newBooks);
    sendJson(res,204,{});
}