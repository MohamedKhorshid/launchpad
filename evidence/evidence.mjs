// Shows that the running app works. The software factory starts the app, runs
// this script against it, then opens the screens and puts the screenshots and
// these requests in the PR. See "Evidence" in docs/getting-started.md.
//
// Fill the app with data at the limits of what it allows, so the screens are
// checked when they're full, and throw when an answer is wrong. When you
// replace the example notes module, replace this with your app's own data.
// BACKEND_URL, WEB_URL and MOBILE_URL hold the addresses.
import assert from "node:assert/strict";

const api = process.env.BACKEND_URL ?? "http://localhost:8080";

async function call(method, path, body) {
  const res = await fetch(`${api}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const text = await res.text();
  return { status: res.status, body: text ? JSON.parse(text) : null };
}

const MAX_TITLE = 200;

// Notes that stay, so they show on the screens.
const titles = [
  "Plain note",
  "Plan the family weekend and buy everything on the list ".repeat(4).slice(0, MAX_TITLE - 1) + ".",
  "W".repeat(MAX_TITLE), // no spaces to wrap at
];
for (const title of titles) {
  const created = await call("POST", "/v1/notes", { title });
  assert.equal(created.status, 201, `create "${title.slice(0, 20)}"`);
  assert.equal(created.body.title, title);
}

// Just past each limit.
assert.equal((await call("POST", "/v1/notes", { title: "" })).status, 422, "no title");
assert.equal((await call("POST", "/v1/notes", { title: "W".repeat(MAX_TITLE + 1) })).status, 422, "title too long");

// Listing.
const listed = await call("GET", "/v1/notes");
assert.equal(listed.status, 200);
for (const title of titles) assert.ok(listed.body.items.some((n) => n.title === title), `"${title.slice(0, 20)}" is listed`);

// Deleting.
const temporary = await call("POST", "/v1/notes", { title: "Delete me" });
assert.equal((await call("DELETE", `/v1/notes/${temporary.body.id}`)).status, 204, "delete");
assert.equal((await call("GET", `/v1/notes/${temporary.body.id}`)).status, 404, "read a deleted note");

// Screens that only show after a tap or some typing. The factory does the
// steps in a browser and puts a screenshot in the PR; by hand, nothing happens.
globalThis.evidence?.scene("Title too long", {
  steps: [{ type: "Write a note", text: "W".repeat(MAX_TITLE + 1) }, { tap: "Add" }],
  see: ["max 200 chars"],
});
