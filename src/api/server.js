import { createServer as createHttpServer } from "node:http";
import { readFile } from "node:fs/promises";
import { dirname, extname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const publicRoot = resolve(projectRoot, "public");

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};

export function createTaskStore(initialTasks = []) {
  let nextId = initialTasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;
  const tasks = initialTasks.map((task) => ({
    id: task.id,
    title: task.title,
    done: Boolean(task.done),
  }));

  return {
    all() {
      return tasks.map(copyTask);
    },
    add(title) {
      const trimmedTitle = String(title ?? "").trim();

      if (!trimmedTitle) {
        throw new Error("Tytul zadania jest wymagany");
      }

      const task = {
        id: nextId,
        title: trimmedTitle,
        done: false,
      };

      nextId += 1;
      tasks.push(task);

      return copyTask(task);
    },
    toggle(id) {
      const task = tasks.find((item) => item.id === Number(id));

      if (!task) {
        return null;
      }

      task.done = !task.done;
      return copyTask(task);
    },
  };
}

export function createApp({ store = createTaskStore() } = {}) {
  return async function handleRequest(request, response) {
    const url = new URL(request.url, `http://${request.headers.host ?? "localhost"}`);

    try {
      if (url.pathname === "/api/tasks" && request.method === "GET") {
        sendJson(response, 200, store.all());
        return;
      }

      if (url.pathname === "/api/tasks" && request.method === "POST") {
        const body = await readJson(request);
        const task = store.add(body.title);
        sendJson(response, 201, task);
        return;
      }

      const toggleMatch = url.pathname.match(/^\/api\/tasks\/(\d+)\/toggle$/);
      if (toggleMatch && request.method === "PATCH") {
        const task = store.toggle(toggleMatch[1]);

        if (!task) {
          sendJson(response, 404, { error: "Nie znaleziono zadania" });
          return;
        }

        sendJson(response, 200, task);
        return;
      }

      if (url.pathname.startsWith("/api/")) {
        sendJson(response, 404, { error: "Nie znaleziono endpointu API" });
        return;
      }

      await serveStaticFile(url.pathname, response);
    } catch (error) {
      sendJson(response, 400, { error: error.message });
    }
  };
}

export function startServer(port = process.env.PORT ?? 3000) {
  const server = createHttpServer(createApp());

  server.listen(port, () => {
    console.log(`Aplikacja dziala na http://localhost:${port}`);
  });

  return server;
}

function copyTask(task) {
  return {
    id: task.id,
    title: task.title,
    done: task.done,
  };
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
  });
  response.end(JSON.stringify(payload));
}

async function readJson(request) {
  let body = "";

  for await (const chunk of request) {
    body += chunk;
  }

  if (!body) {
    return {};
  }

  return JSON.parse(body);
}

async function serveStaticFile(pathname, response) {
  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const root = requestedPath.startsWith("/src/ui/") ? projectRoot : publicRoot;
  const filePath = resolve(root, `.${requestedPath}`);

  if (relative(root, filePath).startsWith("..")) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  try {
    const file = await readFile(filePath);
    response.writeHead(200, {
      "Content-Type": contentTypes[extname(filePath)] ?? "text/plain; charset=utf-8",
    });
    response.end(file);
  } catch {
    response.writeHead(404);
    response.end("Not found");
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  startServer();
}
