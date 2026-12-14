const { createServer } = require('node:http');

const PORT = process.env.PORT || 3000;

const server = createServer((req, res) => {
    res.end('Hello World');
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});