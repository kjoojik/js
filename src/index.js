import http from "node:http";
import { add, subtract, multiply, divide } from "./math.js";

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const a = Number(url.searchParams.get("a"));
  const b = Number(url.searchParams.get("b"));

  res.setHeader("Content-Type", "application/json");

  const routes = {
    "/": () => ({ message: "JS Calculator API", endpoints: ["/add", "/subtract", "/multiply", "/divide"] }),
    "/add": () => ({ operation: "add", a, b, result: add(a, b) }),
    "/subtract": () => ({ operation: "subtract", a, b, result: subtract(a, b) }),
    "/multiply": () => ({ operation: "multiply", a, b, result: multiply(a, b) }),
    "/divide": () => {
      try {
        return { operation: "divide", a, b, result: divide(a, b) };
      } catch (e) {
        res.statusCode = 400;
        return { error: e.message };
      }
    },
  };

  const handler = routes[url.pathname];
  if (handler) {
    res.end(JSON.stringify(handler()));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Not found" }));
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
