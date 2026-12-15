export function sendJson(res, status, data) {
    res.writeHead(status, {'Content-Type': 'application/json'})
    res.end(JSON.stringify(data))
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
    return JSON.parse(raw);
}