export function sendJson(res, status, data, id = null) {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    if (id != null) {
        res.setHeader('Location', `/api/books/${id}`);
    }
    res.writeHead(status);
    res.end(JSON.stringify(data));
}

export function sendNotAllowed(res, allowedMethods) {
    const allow = Array.isArray(allowedMethods) ? allowedMethods.join(', ') : allowedMethods;
    res.writeHead(405, {
        'Allow': allow,
        'Content-Type': 'application/json; charset=utf-8',
    });
    res.end(JSON.stringify({error: "Method not Allowed"}));
}

export async function parseBody(req) {
    const chunks = [];
    for await (const chunk of req) {
        chunks.push(chunk);
    }
    const raw = Buffer.concat(chunks).toString('utf-8').trim();
    if (!raw) {
        return {};
    }
    try {
        return JSON.parse(raw);
    } catch {
        const err = new Error('Wrong JSON body');
        err.statusCode = 400;
        throw err;
    }
}