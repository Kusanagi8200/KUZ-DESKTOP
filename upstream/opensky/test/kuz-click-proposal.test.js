"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const zlib = require("node:zlib");

const {
    parseProposal,
    proposeClick
} = require("../app/kuz-click-proposal");

const valid = JSON.stringify({
    steps: [{action: "click", x: 500, y: 500, effect: "none"}]
});

const image = "data:image/png;base64,AAAA";

test("valid proposal", () => {
    assert.deepEqual(parseProposal(valid), {x: 500, y: 500});
});

test("reject malformed structures", () => {
    for (const value of [
        "", "{}", "null", "[]",
        '{"steps":[]}',
        '{"answer":"Done"}'
    ]) {
        assert.throws(() => parseProposal(value));
    }
});

test("reject invalid coordinates", () => {
    for (const value of [-1, 1001, 1.5, "500", null]) {
        const reply = JSON.parse(valid);
        reply.steps[0].x = value;
        assert.throws(() => parseProposal(JSON.stringify(reply)));
    }
});

test("reject additional actions and fields", () => {
    const reply = JSON.parse(valid);
    reply.steps.push(reply.steps[0]);
    assert.throws(() => parseProposal(JSON.stringify(reply)));

    const extra = JSON.parse(valid);
    extra.steps[0].extra = true;
    assert.throws(() => parseProposal(JSON.stringify(extra)));
});

test("reject wrong action and effect", () => {
    for (const field of ["action", "effect"]) {
        const reply = JSON.parse(valid);
        reply.steps[0][field] = "unknown";
        assert.throws(() => parseProposal(JSON.stringify(reply)));
    }
});

test("verify specialized protocol", async () => {
    const client = {
        here: true,
        async complete(messages, point, signal, options) {
            assert.equal(point, false);
            assert.equal(options.schema.properties.steps.maxItems, 1);
            return valid;
        }
    };

    const result = await proposeClick(
        client, image, "Green rectangle",
        new AbortController().signal
    );

    assert.deepEqual(result, {x: 500, y: 500});
});

test("reject aborted inference", async () => {
    const controller = new AbortController();

    const client = {
        here: true,
        async complete() {
            controller.abort();
            return valid;
        }
    };

    await assert.rejects(() => proposeClick(
        client, image, "Green rectangle", controller.signal
    ));
});

function crc32(buffer) {
    let c = 0xffffffff;

    for (const byte of buffer) {
        c ^= byte;
        for (let i = 0; i < 8; i++)
            c = (c >>> 1) ^ ((c & 1) ? 0xedb88320 : 0);
    }

    return (c ^ 0xffffffff) >>> 0;
}

function chunk(name, data) {
    const body = Buffer.concat([Buffer.from(name), data]);
    const size = Buffer.alloc(4);
    const crc = Buffer.alloc(4);

    size.writeUInt32BE(data.length);
    crc.writeUInt32BE(crc32(body));

    return Buffer.concat([size, body, crc]);
}

const width = 800;
const height = 600;

const colors = [
    [0, 230, 0],
    [230, 0, 0],
    [0, 100, 255]
];

const names = [
    ["green", "vert"],
    ["red", "rouge"],
    ["blue", "bleu"]
];

function picture(positions) {
    const raw = Buffer.alloc((width * 3 + 1) * height);

    for (let y = 0; y < height; y++) {
        const row = y * (width * 3 + 1);

        for (let x = 0; x < width; x++) {
            let color = [24, 24, 24];

            positions.forEach(([cx, cy], index) => {
                if (Math.abs(x - cx) <= 45 &&
                    Math.abs(y - cy) <= 32)
                    color = colors[index];
            });

            const offset = row + 1 + x * 3;
            raw[offset] = color[0];
            raw[offset + 1] = color[1];
            raw[offset + 2] = color[2];
        }
    }

    const header = Buffer.alloc(13);
    header.writeUInt32BE(width, 0);
    header.writeUInt32BE(height, 4);
    header[8] = 8;
    header[9] = 2;

    const png = Buffer.concat([
        Buffer.from([137,80,78,71,13,10,26,10]),
        chunk("IHDR", header),
        chunk("IDAT", zlib.deflateSync(raw)),
        chunk("IEND", Buffer.alloc(0))
    ]);

    return "data:image/png;base64," + png.toString("base64");
}

const layouts = [
    [[150,100], [400,300], [650,500]],
    [[650,100], [150,300], [400,500]],
    [[400,100], [650,300], [150,500]],
    [[150,500], [400,100], [650,300]],
    [[650,500], [150,100], [400,300]],
    [[400,500], [650,100], [150,300]]
];

for (let i = 0; i < layouts.length; i++) {
    for (let lang = 0; lang < 2; lang++) {
        test(`vision ${i + 1} language ${lang}`, {
            skip: process.env.KUZ_QUALIFY !== "1"
        }, async () => {
            const LocalVision = require(process.env.KUZ_LOCAL_VISION);

            const client = Object.assign(
                Object.create(LocalVision.prototype),
                {
                    provider: "here",
                    here: true,
                    studio: true,
                    model: "qwen4-35b-a3b",
                    request: fetch,
                    server: async () => "http://127.0.0.1:18087"
                }
            );

            const target = i % 3;
            const expected = layouts[i][target];

            const prompt = lang === 0
                ? `Click the center of the ${names[target][0]} rectangle.`
                : `Clique au centre du rectangle ${names[target][1]}.`;

            const start = performance.now();

            const result = await proposeClick(
                client,
                picture(layouts[i]),
                prompt,
                AbortSignal.timeout(30000)
            );

            const distance = Math.hypot(
                result.x * width / 1000 - expected[0],
                result.y * height / 1000 - expected[1]
            );

            const passed = distance <= 20;

            console.log(
                `KUZ_CASE_${i + 1}_${lang}=${passed ? "PASS" : "FAIL"},` +
                `DISTANCE_${distance.toFixed(2)},` +
                `MS_${Math.round(performance.now() - start)}`
            );

            assert.ok(passed, "POSITION_ERROR");
        });
    }
}
