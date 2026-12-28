import assert from "node:assert/strict";
import test from "node:test";
import { soundEngine } from "../src/lib/sound-engine.ts";

test("blocked hovers are discarded and the first audible tick plays at time zero", (t) => {
  const starts = [];
  let time = 0;
  const param = { setValueAtTime() {}, exponentialRampToValueAtTime() {} };

  class TestAudioContext extends EventTarget {
    state = "suspended";

    get currentTime() {
      return time;
    }

    async resume() {
      this.state = "running";
      this.dispatchEvent(new Event("statechange"));
    }

    createOscillator() {
      return {
        frequency: param,
        connect() {},
        start: (at) => starts.push(at),
        stop() {},
      };
    }

    createGain() {
      return { gain: param, connect() {} };
    }
  }

  const activation = { isActive: false };
  globalThis.window = {
    AudioContext: TestAudioContext,
    navigator: { userActivation: activation },
  };
  t.after(() => {
    delete globalThis.window;
  });

  const ready = [];
  const unsubscribe = soundEngine.observeReady((value) => ready.push(value));
  t.after(unsubscribe);
  soundEngine.play("tick");
  soundEngine.playNote(1);
  assert.deepEqual(starts, []);
  assert.deepEqual(ready, [false]);

  activation.isActive = true;
  soundEngine.play("tick");
  assert.deepEqual(ready, [false, true]);

  time = 0.01;
  soundEngine.play("tick");
  time = 0.05;
  soundEngine.play("tick");
  assert.deepEqual(starts, [0, 0.05]);
});
