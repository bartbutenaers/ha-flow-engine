/** A real Home Assistant in a temporary folder, with only our examples. */

import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import {
  cp,
  mkdtemp,
  readFile,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

const REPOSITORY = resolve(import.meta.dirname, "../..");
/** Of its own, so this also works next to scripts/develop. */
const URL = "http://localhost:18124";
/** The first start also installs what Home Assistant itself needs. */
const PATIENCE = 300_000;

const CONFIGURATION = `
homeassistant: {time_zone: Europe/Brussels}
http: {server_port: 18124}
frontend:
config:
input_boolean: {garage: , light: }
template: [{light: [{name: Kitchen lamp, turn_on: [], turn_off: []}]}]
logger: {default: error}
`;

export interface Home {
  url: string;
  /** What the frontend keeps in the browser of somebody who is logged in. */
  tokens: string;
  /** What is in flows.yaml now. */
  flows(): Promise<string>;
  /** Put the examples back, so no check depends on the one before it. */
  reset(): Promise<void>;
  stop(): Promise<void>;
}

async function post(path: string, body: unknown, token?: string): Promise<any> {
  const response = await fetch(URL + path, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...(token && { authorization: `Bearer ${token}` }),
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`${path}: ${await response.text()}`);
  return response.json();
}

/** Say that our port works. Until then a dialog covers everything, and it is undone later. */
async function keepPort(access_token: string): Promise<void> {
  const socket = new WebSocket(`${URL.replace("http", "ws")}/api/websocket`);
  const send = (message: object) => socket.send(JSON.stringify(message));
  try {
    await new Promise<void>((done, fail) => {
      socket.onerror = () => fail(new Error("No connection"));
      socket.onmessage = ({ data }) => {
        const message = JSON.parse(data as string);
        if (message.type === "auth_required") {
          send({ type: "auth", access_token });
        } else if (message.type === "auth_ok") {
          send({ id: 1, type: "http/config/promote" });
        } else if (message.success) done();
        else fail(new Error(data as string));
      };
    });
  } finally {
    socket.close();
  }
}

/** Until then a message covers some of our buttons. */
async function started(token: string): Promise<void> {
  const headers = { authorization: `Bearer ${token}` };
  const response = await fetch(`${URL}/api/config`, { headers });
  const { state } = (await response.json()) as { state: string };
  if (state === "RUNNING") return undefined;
  await sleep(500);
  return started(token);
}

/** Do what a person does the first time, up to adding our integration. */
async function moveIn(): Promise<Record<string, unknown>> {
  const client_id = `${URL}/`;
  const { auth_code: code } = await post("/api/onboarding/users", {
    client_id,
    name: "Test",
    username: "test",
    password: randomUUID(),
    language: "en",
  });
  const response = await fetch(`${URL}/auth/token`, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      client_id,
    }),
  });
  const tokens = (await response.json()) as { access_token: string };
  const token = tokens.access_token;
  await started(token);
  await post("/api/onboarding/core_config", {}, token);
  await post("/api/onboarding/analytics", {}, token);
  await post(
    "/api/onboarding/integration",
    { client_id, redirect_uri: client_id },
    token
  );
  await keepPort(token);
  const flows = "/api/config/config_entries/flow";
  const { flow_id } = await post(flows, { handler: "flow" }, token);
  await post(`${flows}/${flow_id}`, {}, token);
  return {
    ...tokens,
    hassUrl: URL,
    clientId: client_id,
    expires: Date.now() + PATIENCE * 5,
  };
}

export async function startHome(): Promise<Home> {
  const config = await mkdtemp(join(tmpdir(), "flow-browser-"));
  const flows = join(config, "flows.yaml");
  const examples = join(import.meta.dirname, "flows.yaml");
  await writeFile(join(config, "configuration.yaml"), CONFIGURATION);
  await cp(examples, flows);
  await symlink(
    join(REPOSITORY, "custom_components"),
    join(config, "custom_components")
  );
  const hass = spawn(join(REPOSITORY, ".venv/bin/hass"), ["--config", config], {
    stdio: "inherit",
  });
  const gone = new Promise<void>((done) => {
    hass.once("exit", () => done());
  });
  const stop = async () => {
    hass.kill();
    await gone;
    await rm(config, { recursive: true, force: true });
  };

  const answers = async (): Promise<void> => {
    if (hass.exitCode !== null) throw new Error("Home Assistant stopped");
    const ready = await fetch(`${URL}/api/onboarding`).then(
      ({ ok }) => ok,
      () => false
    );
    if (ready) return undefined;
    await sleep(500);
    return answers();
  };
  try {
    await Promise.race([
      answers(),
      sleep(PATIENCE, undefined, { ref: false }).then(() => {
        throw new Error("Home Assistant does not answer");
      }),
    ]);
    const tokens = await moveIn();
    return {
      url: URL,
      tokens: JSON.stringify(tokens),
      flows: () => readFile(flows, "utf8"),
      async reset() {
        await cp(examples, flows);
        const token = tokens["access_token"] as string;
        await post("/api/services/flow/reload", {}, token);
      },
      stop,
    };
  } catch (error) {
    await stop();
    throw error;
  }
}
