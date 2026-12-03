"use client";

import { secretFlow as copy } from "@/content/interactives/secret-flow";
import { FlowBoard, type Engine, type Say, type Scenarios } from "./FlowBoard";
import type { Edge } from "./flow-engine";

// Secrets vault: the code keeps only the name, the vault keeps the value, and a bridge
// inside the cluster delivers it to the pod. Also the two wrong ways and a password rotation.

const FAKE = "S3nh@123";
const HIDDEN = "••••";

const EDGES: Edge[] = [
  ["code", "pipe"], ["manifest", "pipe"],
  ["pipe", "pod"],
  ["vault", "eso"],
  ["eso", "secret"],
  ["secret", "pod"],
  // The pipeline reading the vault itself, used only in the "pipeline writes the yml" scenario.
  ["pipe", "vault", true],
];

function build({ travel, sleep, mark }: Engine, say: Say): Scenarios {
  const t = copy.tags;
  const m = copy.messages;

  /** Code and manifest go from Git to the pipeline. */
  async function commit(id: number, codeLabel = "commit", kind: "req" | "err" = "req") {
    await Promise.all([
      travel("code-pipe", codeLabel, kind, 1000, false, id),
      (async () => { await sleep(250, id); await travel("manifest-pipe", "yml", "req", 1000, false, id); })(),
    ]);
    mark("pipe", "on");
  }

  /** The bridge inside the cluster reads the vault and fills the Kubernetes Secret. */
  async function sync(id: number, ask = "busca") {
    await travel("vault-eso", ask, "req", 900, true, id);
    mark("vault", "on");
    await travel("vault-eso", HIDDEN, "ok", 900, false, id);
    mark("eso", "on");
  }

  return {
    async right(id) {
      mark("code", "on", t.clean); mark("manifest", "on");
      say(m.right[0], "${...}");
      await sleep(1200, id);
      await commit(id);
      say(m.right[1], "deploy");
      await travel("pipe-pod", "deploy", "req", 1100, false, id);
      say(m.right[2], "busca");
      await sync(id);
      say(m.right[3]);
      await travel("eso-secret", HIDDEN, "ok", 800, false, id);
      mark("secret", "on", t.value);
      await travel("secret-pod", "env var", "ok", 900, false, id);
      mark("pod", "on", t.ready);
      say(m.right[4], "OK", "ok");
    },
    async pipeline(id) {
      mark("code", "on", t.clean);
      say(m.pipeline[0], "${...}");
      await commit(id);
      await sleep(400, id);
      say(m.pipeline[1], "busca");
      await travel("pipe-vault", "busca", "req", 900, false, id);
      mark("vault", "on");
      await travel("pipe-vault", FAKE, "err", 900, true, id);
      mark("pipe", "slow", t.leakYml);
      await sleep(800, id);
      say(m.pipeline[2], "deploy");
      await travel("pipe-pod", `yml + ${FAKE}`, "err", 1200, false, id);
      mark("pod", "on");
      await sleep(900, id);
      mark("pipe", "err", t.leakLog);
      say(m.pipeline[3], "!", "warn");
    },
    async code(id) {
      mark("code", "err", t.leakGit);
      say(m.code[0], FAKE, "warn");
      await sleep(1400, id);
      say(m.code[1], FAKE, "warn");
      await travel("code-pipe", FAKE, "err", 1100, false, id);
      mark("pipe", "on");
      await travel("pipe-pod", FAKE, "err", 1100, false, id);
      mark("pod", "on");
      await sleep(600, id);
      say(m.code[2], "!", "warn");
    },
    async rotate(id) {
      mark("secret", "on"); mark("pod", "on"); mark("eso", "on");
      await sleep(900, id);
      mark("vault", "on", t.newPass);
      say(m.rotate[0], "nova");
      await sleep(1400, id);
      say(m.rotate[1], "busca");
      await sync(id, "mudou?");
      say(m.rotate[2]);
      await travel("eso-secret", HIDDEN, "ok", 800, false, id);
      mark("secret", "on", t.updated);
      await travel("secret-pod", "env var", "ok", 900, false, id);
      mark("pod", "on", t.restarted);
      say(m.rotate[3], "OK", "ok");
    },
  };
}

export function SecretFlow() {
  return <FlowBoard copy={copy} edges={EDGES} build={build} />;
}
