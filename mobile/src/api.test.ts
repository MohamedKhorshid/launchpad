import { afterEach, describe, expect, it, jest } from "@jest/globals";
import { api } from "./api";

const realFetch = globalThis.fetch;

function mockFetch(status: number, body?: unknown) {
  const fetchMock = jest.fn(async (_url: string, _init?: RequestInit) => ({
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  }));
  globalThis.fetch = fetchMock as unknown as typeof fetch;
  return fetchMock;
}

afterEach(() => {
  globalThis.fetch = realFetch;
});

describe("api client", () => {
  it("unwraps the notes list", async () => {
    const fetchMock = mockFetch(200, { items: [{ id: "1", title: "a", body: "", createdAt: "" }] });
    await expect(api.listNotes()).resolves.toHaveLength(1);
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/v1\/notes$/);
  });

  it("surfaces backend error messages", async () => {
    mockFetch(422, { error: "title is required" });
    await expect(api.createNote("")).rejects.toThrow("title is required");
  });

  it("returns nothing for 204 responses", async () => {
    mockFetch(204);
    await expect(api.deleteNote("1")).resolves.toBeUndefined();
  });
});
