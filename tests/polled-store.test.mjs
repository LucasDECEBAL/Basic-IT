import assert from "node:assert/strict";
import { after, test } from "node:test";
import { createPolledStore } from "../src/lib/polled-store.ts";

const originalFetch = globalThis.fetch;
after(() => { globalThis.fetch = originalFetch; });

test("identical polling responses reuse the snapshot", async () => {
  globalThis.fetch = async () => Response.json({ count: 1 });
  const store = createPolledStore("/test", {}, value => value);
  await store.refresh();
  const snapshot = store.getSnapshot();
  await store.refresh();
  assert.equal(store.getSnapshot(), snapshot);
});

test("a 401 clears previously loaded admin data", async () => {
  globalThis.fetch = async () => Response.json(["private reservation"]);
  const store = createPolledStore("/test", [], value => value);
  await store.refresh();
  globalThis.fetch = async () => new Response(null, { status: 401 });
  await store.refresh();
  assert.deepEqual(store.getSnapshot().data, []);
  assert.equal(store.getSnapshot().status, "error");
});

test("a mutation refresh waits for an old request then fetches current data", async () => {
  let release;
  let calls = 0;
  globalThis.fetch = () => {
    calls += 1;
    if (calls === 1) return new Promise(resolve => { release = resolve; });
    return Promise.resolve(Response.json({ count: 2 }));
  };
  const store = createPolledStore("/test", {}, value => value);
  const poll = store.refresh();
  const refresh = store.refresh();
  release(Response.json({ count: 1 }));
  await Promise.all([poll, refresh]);
  assert.equal(calls, 2);
  assert.deepEqual(store.getSnapshot().data, { count: 2 });
});

test("unsubscribing clears cached data and prevents late requests restoring it", async () => {
  const previousWindow = globalThis.window;
  const previousDocument = globalThis.document;
  globalThis.window = Object.assign(new EventTarget(), { setInterval, clearInterval });
  globalThis.document = new EventTarget();
  let release;
  globalThis.fetch = () => new Promise(resolve => { release = resolve; });
  try {
    const store = createPolledStore("/test", [], value => value);
    const unsubscribe = store.subscribe(() => {});
    unsubscribe();
    release(Response.json(["private reservation"]));
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual(store.getSnapshot().data, []);
    assert.equal(store.getSnapshot().status, "loading");
  } finally {
    if (previousWindow === undefined) delete globalThis.window;
    else globalThis.window = previousWindow;
    if (previousDocument === undefined) delete globalThis.document;
    else globalThis.document = previousDocument;
  }
});
