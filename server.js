import { createServer } from "http";
import { parse } from "url";
import { readFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const server = createServer(async (req, res) => {
  const parsedUrl = parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // Configuração CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "text/html; charset=utf-8");

  try {
    if (pathname === "/" || pathname === "/index.html") {
      const html = await readFile(join(__dirname, "index.html"), "utf8");
      res.writeHead(200);
      res.end(html);
    } else if (pathname === "/styles.css") {
      res.setHeader("Content-Type", "text/css");
      const css = await readFile(join(__dirname, "styles.css"), "utf8");
      res.writeHead(200);
      res.end(css);
    } else {
      res.writeHead(404);
      res.end("Página não encontrada");
    }
  } catch (error) {
    res.writeHead(500);
    res.end("Erro interno do servidor");
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
