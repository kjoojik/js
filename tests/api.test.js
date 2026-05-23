import { createServer } from "node:http";
import { afterEach, describe, expect, it } from "vitest";
import { createApp, createTaskStore } from "../src/api/server.js";

let server;

afterEach(async () => {
  if (!server) {
    return;
  }

  await new Promise((resolve, reject) => {
    server.close((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
  server = undefined;
});

describe("API /api/tasks", () => {
  it("zwraca liste zadan z magazynu danych", async () => {
    const baseUrl = await startTestServer([
      { id: 1, title: "Nauczyc sie fetch", done: false },
      { id: 2, title: "Napisac test API", done: true },
    ]);

    const response = await fetch(`${baseUrl}/api/tasks`);
    const tasks = await response.json();

    expect(response.status).toBe(200);
    expect(tasks).toEqual([
      { id: 1, title: "Nauczyc sie fetch", done: false },
      { id: 2, title: "Napisac test API", done: true },
    ]);
  });

  it("dodaje nowe zadanie przez POST", async () => {
    const baseUrl = await startTestServer();

    const response = await fetch(`${baseUrl}/api/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: "  Przetestowac formularz  " }),
    });
    const createdTask = await response.json();

    expect(response.status).toBe(201);
    expect(createdTask).toEqual({
      id: 1,
      title: "Przetestowac formularz",
      done: false,
    });
  });

  it("odrzuca puste tytuly z czytelnym bledem", async () => {
    const baseUrl = await startTestServer();

    const response = await fetch(`${baseUrl}/api/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: "   " }),
    });
    const error = await response.json();

    expect(response.status).toBe(400);
    expect(error).toEqual({ error: "Tytul zadania jest wymagany" });
  });

  it("przelacza status zadania przez PATCH", async () => {
    const baseUrl = await startTestServer([
      { id: 7, title: "Kliknac checkbox", done: false },
    ]);

    const response = await fetch(`${baseUrl}/api/tasks/7/toggle`, {
      method: "PATCH",
    });
    const updatedTask = await response.json();

    expect(response.status).toBe(200);
    expect(updatedTask).toEqual({
      id: 7,
      title: "Kliknac checkbox",
      done: true,
    });
  });
});

async function startTestServer(initialTasks = []) {
  const store = createTaskStore(initialTasks);
  server = createServer(createApp({ store }));

  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();

  return `http://127.0.0.1:${port}`;
}
