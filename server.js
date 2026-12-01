const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const files = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/styles.css": ["styles.css", "text/css; charset=utf-8"],
  "/app.js": ["app.js", "text/javascript; charset=utf-8"],
};
const port = Number(process.env.PORT || 3000);
const server = http.createServer((req, res) => {
  const route = files[new URL(req.url, "http://localhost").pathname];
  if (!route) {
    res.writeHead(404);
    return res.end("Not found");
  }
  fs.readFile(path.join(__dirname, route[0]), (error, data) => {
    if (error) {
      console.error(error);
      res.writeHead(500);
      return res.end("Unable to load page");
    }
    res.writeHead(200, { "Content-Type": route[1] });
    res.end(data);
  });
});
server.listen(port, "127.0.0.1", () => {
  console.log(`Little Emoji is ready at http://localhost:${port}`);
});
