
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const code = fs.readFileSync(
  path.join(__dirname, "../app/kuz-x11-handoff.js"),
  "utf8"
);

function harness() {
  const state = {
    active: "42",
    pid: "123",
    start: "1000",
    focused: false,
    activations: 0,
    actualToken: "fixture"
  };

  const execFile = async (_, args, options) => {
    options.signal?.throwIfAborted();

    if (args[0] === "getactivewindow")
      return { stdout: state.active };

    if (args[0] === "getwindowpid")
      return { stdout: state.pid };

    if (args[0] === "windowactivate") {
      state.activations++;
      state.active = args[2];
      state.focused = false;
      return { stdout: "" };
    }

    throw Error("Unexpected native command");
  };

  const imports = {
    "node:child_process": { execFile },
    "node:util": { promisify: value => value },
    "node:fs": {
      readFileSync: () =>
        "123 (fixture) " +
        ["S", ...Array(18).fill("0"), state.start].join(" ")
    },
    "node:timers/promises": {
      setTimeout: async () => {}
    }
  };

  const sandbox = {
    module: { exports: {} },
    require: name => imports[name]
  };

  vm.runInNewContext(code, sandbox);

  const handle = Buffer.alloc(8);
  handle.writeUInt32LE(99);

  const bar = {
    isFocused: () => state.focused,
    getNativeWindowHandle: () => handle
  };

  const target = { id: "42", token: "fixture" };

  return {
    state,
    api: sandbox.module.exports,
    target,
    bar,
    focusBar() {
      state.active = "99";
      state.focused = true;
    },
    foreground: async () => ({
      id: state.active,
      token: state.actualToken
    })
  };
}

test("X11 restores the exact remembered window", async () => {
  const h = harness();
  const saved = await h.api.remember(h.target);
  h.focusBar();

  const result = await h.api.restore(
    saved, h.bar, h.foreground
  );

  assert.equal(result.id, "42");
  assert.equal(h.state.activations, 1);
});

test("X11 rejects a different process owner", async () => {
  const h = harness();
  const saved = await h.api.remember(h.target);
  h.focusBar();
  h.state.pid = "124";

  await assert.rejects(
    h.api.restore(saved, h.bar, h.foreground),
    /owner changed/
  );

  assert.equal(h.state.activations, 0);
});

test("X11 rejects a recycled process identity", async () => {
  const h = harness();
  const saved = await h.api.remember(h.target);
  h.focusBar();
  h.state.start = "1001";

  await assert.rejects(
    h.api.restore(saved, h.bar, h.foreground),
    /owner changed/
  );

  assert.equal(h.state.activations, 0);
});

test("X11 rejects an unexpected foreground window", async () => {
  const h = harness();
  const saved = await h.api.remember(h.target);
  h.focusBar();
  h.state.active = "77";

  await assert.rejects(
    h.api.restore(saved, h.bar, h.foreground),
    /Bar no longer active/
  );

  assert.equal(h.state.activations, 0);
});

test("X11 rejects a changed accessibility identity", async () => {
  const h = harness();
  const saved = await h.api.remember(h.target);
  h.focusBar();
  h.state.actualToken = "different";

  await assert.rejects(
    h.api.restore(saved, h.bar, h.foreground),
    /verification failed/
  );
});

test("X11 rejects an invalid window identifier", async () => {
  const h = harness();

  await assert.rejects(
    h.api.remember({ id: "0", token: "fixture" }),
    /Missing X11 target/
  );

  assert.equal(h.state.activations, 0);
});

test("X11 rejects a window which is not foreground", async () => {
  const h = harness();
  h.state.active = "77";

  await assert.rejects(
    h.api.remember(h.target),
    /no longer active/
  );

  assert.equal(h.state.activations, 0);
});

test("X11 refuses an aborted handoff", async () => {
  const h = harness();
  const saved = await h.api.remember(h.target);
  h.focusBar();

  const controller = new AbortController();
  controller.abort();

  await assert.rejects(
    h.api.restore(
      saved, h.bar, h.foreground, controller.signal
    )
  );

  assert.equal(h.state.activations, 0);
});
