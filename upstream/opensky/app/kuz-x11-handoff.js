
const { execFile } = require("node:child_process");
const { promisify } = require("node:util");
const { readFileSync } = require("node:fs");
const { setTimeout: delay } = require("node:timers/promises");

const exec = promisify(execFile);

async function xdo(args, signal) {
  const { stdout } = await exec(
    "/usr/bin/xdotool", args,
    { timeout: 2000, signal }
  );
  return stdout.trim();
}

function validID(id) {
  return typeof id === "string" &&
    /^[1-9]\d{0,9}$/.test(id) &&
    Number(id) > 1 && Number(id) <= 0xffffffff;
}

async function identity(id, signal) {
  if (!validID(id)) throw Error("Invalid X11 window");
  const pid = await xdo(["getwindowpid", id], signal);
  if (!/^[1-9]\d*$/.test(pid))
    throw Error("Invalid X11 owner");
  const stat = readFileSync(`/proc/${pid}/stat`, "utf8");
  const fields = stat.slice(stat.lastIndexOf(")") + 2).split(" ");
  return `${pid}:${fields[19]}`;
}

async function remember(target, signal) {
  if (!target?.token || !validID(target.id))
    throw Error("Missing X11 target");
  if (await xdo(["getactivewindow"], signal) !== target.id)
    throw Error("Target no longer active");
  const owner = await identity(target.id, signal);
  if (await xdo(["getactivewindow"], signal) !== target.id)
    throw Error("Target changed");
  return { ...target, owner };
}

async function restore(target, bar, foreground, signal) {
  if (!target?.token || !bar.isFocused())
    throw Error("No authorized handoff");

  if (await identity(target.id, signal) !== target.owner)
    throw Error("Window owner changed");

  const barID = String(
    bar.getNativeWindowHandle().readUInt32LE(0)
  );

  if (!bar.isFocused() ||
      await xdo(["getactivewindow"], signal) !== barID)
    throw Error("Bar no longer active");

  signal?.throwIfAborted();

  await xdo(["windowactivate", "--sync", target.id], signal);

  for (let i = 0; i < 20 && bar.isFocused(); i++)
    await delay(25);

  await delay(250);

  const actual = await foreground();
  if (bar.isFocused() ||
      actual?.id !== target.id ||
      actual?.token !== target.token)
    throw Error("X11 target verification failed");

  return actual;
}

module.exports = { remember, restore };
