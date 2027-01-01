"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { Guard } = require("../app/controls/guard");
const { Access } = require("../app/controls/platform");
const LocalVision = require("../app/local-vision");
const { explicitButton } = require("../app/kuz-click-proposal");

const frame = "data:image/png;base64,YWJj";
const bounds = {x: 0, y: 0, width: 1000, height: 1000};

const button = {
    id: "button-1",
    role: "button",
    name: "Recherche",
    x: 450, y: 450, width: 100, height: 100
};

function setup({controls = [button], allow = false} = {}) {
    const events = [];

    const guard = new Guard({
        bounds: () => bounds,
        access: new Access({
            snapshot: () => ({window: "window-1", controls}),
            matches: () => true,
            press: () => {
                events.push("press");
                return true;
            }
        }, 120),
        read: async () => frame,
        patchMatches: (a, b) => a === b,
        approve: async () => {
            events.push("ask");
            return allow;
        },
        reviewMode: () => "never",
        showLabel() {},
        delay: async () => {}
    });

    const dispatch = async (steps, check) => {
        for (const step of steps)
            await guard.before(step, check);
    };

    return {guard, events, dispatch};
}

const point = {x: 500, y: 500};

test("explicit command grammar", () => {
    assert.equal(
        explicitButton('Clique sur le bouton "Recherche"'),
        "Recherche"
    );
    assert.equal(
        explicitButton('Click the button "Search"'),
        "Search"
    );
    assert.equal(
        explicitButton('Click the button "Search" and continue'),
        null
    );
    assert.equal(explicitButton("Highlight Search"), null);
});

test("matching local control produces reference only", async () => {
    const {guard, events, dispatch} = setup();
    await guard.observe(frame, true);
    const run = guard.bind(frame, dispatch);
    const result = await run.kuzProposal("Recherche", point);
    assert.equal(result.action, "click_control");
    assert.match(result.ref, /^c[0-9a-f]{12}-\d+$/);
    assert.equal(result.x, undefined);
    assert.deepEqual(events, []);
});

test("mismatched visual coordinates are rejected", async () => {
    const {guard, events, dispatch} = setup();
    await guard.observe(frame, true);
    const run = guard.bind(frame, dispatch);
    await assert.rejects(
        run.kuzProposal("Recherche", {x: 100, y: 100}),
        /disagree/
    );
    assert.deepEqual(events, []);
});

test("duplicate names are rejected", async () => {
    const {guard, dispatch} = setup({
        controls: [button, {...button, id: "button-2", x: 100}]
    });
    await guard.observe(frame, true);
    const run = guard.bind(frame, dispatch);
    await assert.rejects(
        run.kuzProposal("Recherche", point),
        /ambiguous/
    );
});

test("missing target is rejected", async () => {
    const {guard, dispatch} = setup();
    await guard.observe(frame, true);
    const run = guard.bind(frame, dispatch);
    await assert.rejects(
        run.kuzProposal("Absent", point),
        /missing/
    );
});

test("an observation without control sharing is rejected", async () => {
    const {guard, dispatch} = setup();
    await guard.observe(frame, false);
    const run = guard.bind(frame, dispatch);
    await assert.rejects(
        run.kuzProposal("Recherche", point),
        /target changed/
    );
});

test("stale observation is rejected", async () => {
    const {guard, dispatch} = setup();
    await guard.observe(frame, true);
    const run = guard.bind(frame, dispatch);
    await guard.observe(frame, true);
    await assert.rejects(
        run.kuzProposal("Recherche", point),
        /target changed/
    );
});

test("approval is mandatory even in never mode", async () => {
    const {guard, events, dispatch} = setup();
    await guard.observe(frame, true);
    const run = guard.bind(frame, dispatch);
    const step = await run.kuzProposal("Recherche", point);
    await assert.rejects(run([step]), /cancelled/);
    assert.deepEqual(events, ["ask"]);
});

test("LocalVision uses the guarded path", async () => {
    const {guard, events, dispatch} = setup();
    const errors = [];
    let requests = 0;

    const client = new LocalVision(null, {
        provider: "here",
        model: "qwen4-35b-a3b",
        controlRefs: true,
        preferences: "",
        server: async () => "http://127.0.0.1:1",
        frame: async () => frame,
        observe: (f, share) => guard.observe(f, share),
        bind: (f) => guard.bind(f, dispatch),
        arm() {},
        cancel() {},
        status() {},
        done: assert.fail,
        act: assert.fail,
        error: (e) => errors.push(e)
    }, async () => {
        requests++;
        return {
            ok: true,
            json: async () => ({
                choices: [{
                    finish_reason: "stop",
                    message: {
                        content: JSON.stringify({
                            steps: [{
                                action: "click",
                                x: 500,
                                y: 500,
                                effect: "none"
                            }]
                        })
                    }
                }]
            })
        };
    });

    await client.ask('Clique sur le bouton "Recherche"');

    assert.equal(requests, 1);
    assert.deepEqual(events, ["ask"]);
    assert.equal(errors.length, 1);
    assert.match(errors[0], /cancelled/);
});
