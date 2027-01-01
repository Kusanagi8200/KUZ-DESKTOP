"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const LocalVision = require("../app/local-vision");
const { inspectServer, testPicture } = require("../app/connections");

const {
    ORIGIN, ROOT, MODEL, isKuzRemote, kuzRemote
} = require("../app/kuz-remote");

const config = {
    provider: "custom",
    customBaseUrl: ROOT,
    models: {custom: MODEL}
};

const health = {
    status: "ok",
    model: MODEL,
    sleeping: false
};

const ok = (data) => ({
    ok: true,
    json: async () => data
});

test("only exact configured endpoint and model", () => {
    assert.equal(isKuzRemote(config), true);

    for (const other of [
        {...config, provider: "here"},
        {...config, customBaseUrl: "https://example.invalid/v1"},
        {...config, customBaseUrl: ORIGIN},
        {...config, models: {custom: "other"}},
        {}
    ]) {
        assert.equal(kuzRemote(other), null);
    }
});

test("remote health uses fixed loopback endpoint", async () => {
    const profile = kuzRemote(config, async (url, options) => {
        assert.equal(url, ORIGIN + "/health");
        assert.equal(options.redirect, "error");
        return ok(health);
    });

    assert.equal(await profile.server(), ORIGIN);
    assert.equal(profile.provider, "here");
    assert.equal(profile.restart, undefined);
});

test("reject unavailable inference", async () => {
    const profile = kuzRemote(config, async () => ({ok: false}));
    await assert.rejects(profile.server(), /unavailable/);
});

test("reject wrong or sleeping model", async () => {
    for (const data of [
        {...health, model: "other"},
        {...health, sleeping: true},
        {...health, status: "error"},
        null
    ]) {
        const profile = kuzRemote(config, async () => ok(data));
        await assert.rejects(profile.server(), /not ready/);
    }
});

test("network failure has no fallback", async () => {
    let calls = 0;
    const profile = kuzRemote(config, async () => {
        calls++;
        throw Error("NETWORK_FAILURE");
    });

    await assert.rejects(profile.server(), /NETWORK_FAILURE/);
    assert.equal(calls, 1);
});

test("LocalVision selects native Extensa protocol", async () => {
    let calls = 0;

    const request = async (url, options) => {
        calls++;

        if (url === ORIGIN + "/health")
            return ok(health);

        assert.equal(url, ROOT + "/chat/completions");

        const body = JSON.parse(options.body);

        assert.equal(body.model, MODEL);
        assert.equal(body.stream, false);
        assert.equal(body.chat_template_kwargs.enable_thinking, false);

        return ok({
            choices: [{
                finish_reason: "stop",
                message: {content: "READY"}
            }]
        });
    };

    const client = new LocalVision(
        null, kuzRemote(config, request), request
    );

    const result = await client.complete(
        [{role: "user", content: "READY"}],
        false,
        new AbortController().signal,
        {textOnly: true}
    );

    assert.equal(result, "READY");
    assert.equal(calls, 2);
});

test("real endpoint and native connection setup", {
    skip: process.env.KUZ_REMOTE_LIVE !== "1"
}, async () => {
    const listing = await inspectServer(ROOT, "", fetch);

    assert.ok(listing.models.some((m) => m.id === MODEL));

    const inspected = await inspectServer(ROOT, "", fetch, MODEL);
    assert.equal(inspected.models[0].sees, true);
    console.log("KUZ_NATIVE_SETUP=PASS");

    const client = new LocalVision(null, kuzRemote(config));

    const answer = await client.complete(
        [{
            role: "user",
            content: "Reply with exactly the word READY."
        }],
        false,
        AbortSignal.timeout(30000),
        {textOnly: true}
    );

    assert.match(answer.trim(), /^READY[.!]?$/i);
    console.log("KUZ_LIVE_TEXT=PASS");

    const vision = await client.complete(
        [{
            role: "user",
            content: [
                {type: "image_url", image_url: {url: testPicture}},
                {
                    type: "text",
                    text: "Name the two colors from left to right."
                }
            ]
        }],
        false,
        AbortSignal.timeout(30000),
        {textOnly: true}
    );

    assert.match(vision, /red\b[\s\S]*\bblue/i);
    console.log("KUZ_LIVE_VISION=PASS");
});
