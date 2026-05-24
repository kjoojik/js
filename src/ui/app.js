export function createTaskApp({
  root = document,
  fetcher = fetch,
  apiBase = "",
} = {}) {
  const form = root.querySelector("[data-task-form]");
  const input = root.querySelector("[data-task-title]");
  const list = root.querySelector("[data-task-list]");
  const status = root.querySelector("[data-status]");

  if (!form || !input || !list || !status) {
    throw new Error("Brakuje wymaganych elementow UI");
  }

  async function loadTasks() {
    setStatus("Laduje zadania...");
    const response = await fetcher(`${apiBase}/api/tasks`);
    const tasks = await response.json();

    render(tasks);
    setStatus(tasks.length ? `Liczba zadan: ${tasks.length}` : "Brak zadan. Dodaj pierwsze!");
  }

  async function addTask(title) {
    const response = await fetcher(`${apiBase}/api/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error ?? "Nie udalo sie dodac zadania");
    }

    input.value = "";
    await loadTasks();
  }

  async function toggleTask(id) {
    await fetcher(`${apiBase}/api/tasks/${id}/toggle`, {
      method: "PATCH",
    });
    await loadTasks();
  }

  function render(tasks) {
    list.replaceChildren();

    for (const task of tasks) {
      const item = document.createElement("li");
      item.className = task.done ? "task task--done" : "task";

      const label = document.createElement("label");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.done;
      checkbox.addEventListener("change", () => toggleTask(task.id));

      const title = document.createElement("span");
      title.textContent = task.title;

      label.append(checkbox, title);
      item.append(label);
      list.append(item);
    }
  }

  function setStatus(message) {
    status.textContent = message;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
      await addTask(input.value);
    } catch (error) {
      setStatus(error.message);
    }
  });

  return {
    loadTasks,
    render,
  };
}

const appRoot = typeof document !== "undefined" ? document.querySelector("[data-app]") : null;

if (appRoot) {
  const app = createTaskApp({ root: appRoot });
  app.loadTasks();
}
