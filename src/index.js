export function greet(name = "world") {
  const trimmedName = String(name).trim();
  const recipient = trimmedName.length > 0 ? trimmedName : "world";

  return `Hello, ${recipient}!`;
}
