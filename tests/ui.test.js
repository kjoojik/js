// @vitest-environment jsdom
import { screen, waitFor } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createTaskApp } from "../src/ui/app.js";

describe("UI listy zadan", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <main data-app>
        <form data-task-form>
          <label for="task-title">Nowe zadanie</label>
          <input id="task-title" data-task-title />
          <button type="submit">Dodaj</button>
        </form>
        <p data-status></p>
        <ul data-task-list></ul>
      </main>
    `;
  });

  it("wyswietla zadania pobrane z API", async () => {
    const fetcher = createFakeTaskApi([
      { id: 1, title: "Zrozumiec DOM", done: false },
      { id: 2, title: "Przetestowac UI", done: true },
    ]);
    const app = createTaskApp({
      root: document.querySelector("[data-app]"),
      fetcher,
    });

    await app.loadTasks();

    expect(screen.getByText("Zrozumiec DOM")).not.toBeNull();
    expect(screen.getByText("Przetestowac UI")).not.toBeNull();
    expect(screen.getByText("Liczba zadan: 2")).not.toBeNull();
  });

  it("wysyla formularz do API i odswieza liste", async () => {
    const user = userEvent.setup();
    const fetcher = createFakeTaskApi([]);
    const app = createTaskApp({
      root: document.querySelector("[data-app]"),
      fetcher,
    });

    await app.loadTasks();
    await user.type(screen.getByLabelText("Nowe zadanie"), "Nauczyc sie testow");
    await user.click(screen.getByRole("button", { name: "Dodaj" }));

    await waitFor(() => {
      expect(screen.getByText("Nauczyc sie testow")).not.toBeNull();
    });
    expect(fetcher).toHaveBeenCalledWith("/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: "Nauczyc sie testow" }),
    });
  });

  it("klikniecie checkboxa przelacza zadanie w API", async () => {
    const user = userEvent.setup();
    const fetcher = createFakeTaskApi([
      { id: 1, title: "Zaznaczyc jako gotowe", done: false },
    ]);
    const app = createTaskApp({
      root: document.querySelector("[data-app]"),
      fetcher,
    });

    await app.loadTasks();
    await user.click(screen.getByRole("checkbox"));

    await waitFor(() => {
      expect(screen.getByRole("checkbox").checked).toBe(true);
    });
    expect(fetcher).toHaveBeenCalledWith("/api/tasks/1/toggle", {
      method: "PATCH",
    });
  });
});

function createFakeTaskApi(initialTasks) {
  let nextId = initialTasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;
  let tasks = initialTasks.map((task) => ({ ...task }));

  return vi.fn(async (url, options = {}) => {
    if (url === "/api/tasks" && !options.method) {
      return jsonResponse(tasks);
    }

    if (url === "/api/tasks" && options.method === "POST") {
      const body = JSON.parse(options.body);
      tasks = [
        ...tasks,
        {
          id: nextId,
          title: body.title,
          done: false,
        },
      ];
      nextId += 1;
      return jsonResponse(tasks.at(-1), 201);
    }

    const toggleMatch = url.match(/^\/api\/tasks\/(\d+)\/toggle$/);
    if (toggleMatch && options.method === "PATCH") {
      const id = Number(toggleMatch[1]);
      tasks = tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      );
      return jsonResponse(tasks.find((task) => task.id === id));
    }

    return jsonResponse({ error: "Nieobslugiwany request w tescie" }, 404);
  });
}

function jsonResponse(body, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  };
}
