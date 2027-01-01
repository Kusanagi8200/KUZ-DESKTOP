"use strict";

const ORIGIN = "http://127.0.0.1:18087";
const ROOT = ORIGIN + "/v1";
const MODEL = "qwen4-35b-a3b";

function isKuzRemote(config) {
    return config?.provider === "custom" &&
        config.customBaseUrl === ROOT &&
        config.models?.custom === MODEL;
}

function kuzRemote(config, request = fetch) {
    if (!isKuzRemote(config)) return null;

    return Object.freeze({
        provider: "here",
        model: MODEL,

        async server() {
            const response = await request(ORIGIN + "/health", {
                redirect: "error",
                signal: AbortSignal.timeout(5000)
            });

            if (!response.ok)
                throw Error("KUZ: remote inference unavailable.");

            const health = await response.json();

            if (
                health?.status !== "ok" ||
                health.model !== MODEL ||
                health.sleeping !== false
            )
                throw Error("KUZ: remote model not ready.");

            return ORIGIN;
        }
    });
}

module.exports = {
    ORIGIN, ROOT, MODEL, isKuzRemote, kuzRemote
};
