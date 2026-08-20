import { createServer } from "node:http";

const server = createServer((req, res) => {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("Hello, World!\n");
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
    console.log(`Server listening on PORT ${PORT}`);
});