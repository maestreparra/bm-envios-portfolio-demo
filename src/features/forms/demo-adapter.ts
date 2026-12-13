import type { DemoSubmissionAdapter, DemoSubmissionResult } from "./types";

/**
 * HARD PRIVACY INVARIANT:
 *
 * This module -- and everything it calls -- must NEVER:
 *   - call fetch, XMLHttpRequest, sendBeacon, a Server Action, or any other
 *     network primitive;
 *   - read or write cookies, localStorage, sessionStorage, IndexedDB, Cache
 *     Storage, or the filesystem;
 *   - call console.log/info/warn/error/debug, or any other logging sink;
 *   - return or display a quote number, mailbox id, delivery promise,
 *     callback promise, rate, or operational confirmation.
 *
 * The submitted payload is accepted only to satisfy the typed interface --
 * it is intentionally never read, copied, serialized, or referenced again
 * after the (void payload) line below. The adapter is a pure, local,
 * in-memory, deterministic function: given a payload, it returns
 * `{ status: "demo-complete" }`, or -- only when the in-memory test hook
 * below has been armed -- `{ status: "recoverable-error" }` exactly once.
 *
 * It is deliberately kept behind the small `DemoSubmissionAdapter<T>`
 * interface so a future production adapter can replace it without any
 * change to the form components that call it.
 */

/**
 * In-memory, per-module test hook. Not a URL/query-param switch and not a
 * production UI control -- nothing in the rendered UI reads or sets this.
 * Unit tests call `armDemoAdapterFailureOnce()` directly; Playwright e2e
 * tests arm the same flag before navigation via `page.addInitScript`, which
 * sets `window.__p5cForceDemoFailureOnce = true` -- a programmatic test
 * hook, not a debug query param. The flag consumes itself on first use so a
 * forced failure never repeats across retries.
 */
let forceFailureOnce = false;

function readAndClearWindowTestHook(): boolean {
  if (typeof window === "undefined") return false;
  const testWindow = window as typeof window & { __p5cForceDemoFailureOnce?: boolean };
  if (testWindow.__p5cForceDemoFailureOnce) {
    testWindow.__p5cForceDemoFailureOnce = false;
    return true;
  }
  return false;
}

/** Test-only: arm a single recoverable-failure result on the next `submit()` call. Never called from production UI code. */
export function armDemoAdapterFailureOnce(): void {
  forceFailureOnce = true;
}

/** Creates a demo submission adapter for a given payload shape `T`. Stateless aside from the shared test hook above. */
export function createDemoSubmissionAdapter<T>(): DemoSubmissionAdapter<T> {
  return {
    async submit(payload: Readonly<T>): Promise<DemoSubmissionResult> {
      // The payload is accepted (to satisfy the typed interface) and then
      // deliberately never used again -- no network call, no storage write,
      // no console call, on any path below.
      void payload;

      const shouldFail = forceFailureOnce || readAndClearWindowTestHook();
      if (shouldFail) {
        forceFailureOnce = false;
        return { status: "recoverable-error" };
      }

      return { status: "demo-complete" };
    },
  };
}
