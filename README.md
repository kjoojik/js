# JS Proposal Generator

A tiny dependency-free Node.js CLI that answers "propose something" with a
concrete project idea and a short implementation outline.

## Requirements

- Node.js 18 or newer

## Usage

Run a random proposal:

```sh
npm start
```

Pick deterministically from a seed:

```sh
npm start -- --seed demo
```

Limit the result to a category:

```sh
npm start -- --category developer-tools
```

List available categories:

```sh
npm start -- --list-categories
```

## Development

Run tests with the built-in Node.js test runner:

```sh
npm test
```
