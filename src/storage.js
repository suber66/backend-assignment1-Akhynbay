import fs from 'node:fs/promises';
import path from 'node:path';

const FILE_PATH = path.resolve('data', 'books.json');

export async function readFile() {
    try {
        const content = await fs.readFile(FILE_PATH, 'utf-8');
        return JSON.parse(content);
    } catch(err) {
        if (err.code == 'ENOENT') {
            await writeFile([]);
            return [];
        }
        throw err;
    }
}

export async function writeFile(content) {
    await fs.mkdir(path.dirname(FILE_PATH), {recursive: true });
    await fs.writeFile(FILE_PATH, JSON.stringify(content, null, 2), 'utf-8');
}