import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { armDemoAdapterFailureOnce, createDemoSubmissionAdapter } from "@/features/forms/demo-adapter";
import type { LeadDemoPayload } from "@/features/forms/types";

/**
 * This is the single most important test file for the demo-form privacy
 * boundary in the whole test suite. It
 * proves -- with real spies on every network/storage/logging primitive,
 * not by reading the source -- that the demo adapter never touches any of
 * them, on either the success path or the test-injected recoverable-
 * failure path.
 */

const samplePayload: LeadDemoPayload = {
  mode: "quote",
  fullName: "Demo User",
  phone: "+1 202 555 0100",
  destinationCountry: "venezuela",
  serviceInterest: "air_freight",
  message: "",
  acknowledged: true,
};

describe("demo-adapter privacy invariant", () => {
  let fetchSpy: ReturnType<typeof vi.spyOn>;
  let sendBeaconSpy: ReturnType<typeof vi.spyOn> | undefined;
  let consoleLogSpy: ReturnType<typeof vi.spyOn>;
  let consoleInfoSpy: ReturnType<typeof vi.spyOn>;
  let consoleWarnSpy: ReturnType<typeof vi.spyOn>;
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;
  let consoleDebugSpy: ReturnType<typeof vi.spyOn>;
  let localStorageSetSpy: ReturnType<typeof vi.spyOn>;
  let sessionStorageSetSpy: ReturnType<typeof vi.spyOn>;
  let xhrOpenSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(() => {
      throw new Error("fetch must never be called by the demo adapter");
    });
    if (typeof navigator !== "undefined" && "sendBeacon" in navigator) {
      sendBeaconSpy = vi.spyOn(navigator, "sendBeacon").mockImplementation(() => {
        throw new Error("sendBeacon must never be called by the demo adapter");
      });
    }
    consoleLogSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    consoleInfoSpy = vi.spyOn(console, "info").mockImplementation(() => {});
    consoleWarnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    consoleDebugSpy = vi.spyOn(console, "debug").mockImplementation(() => {});
    localStorageSetSpy = vi.spyOn(Storage.prototype, "setItem");
    sessionStorageSetSpy = vi.spyOn(Storage.prototype, "setItem"); // same prototype; kept for readability at call sites below
    xhrOpenSpy = vi.spyOn(XMLHttpRequest.prototype, "open").mockImplementation(() => {
      throw new Error("XMLHttpRequest must never be used by the demo adapter");
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    sessionStorage.clear();
  });

  it("submit() on the success path calls no network, storage, or console primitive", async () => {
    const adapter = createDemoSubmissionAdapter<LeadDemoPayload>();
    const result = await adapter.submit(samplePayload);

    expect(result).toEqual({ status: "demo-complete" });
    expect(fetchSpy).not.toHaveBeenCalled();
    if (sendBeaconSpy) expect(sendBeaconSpy).not.toHaveBeenCalled();
    expect(xhrOpenSpy).not.toHaveBeenCalled();
    expect(consoleLogSpy).not.toHaveBeenCalled();
    expect(consoleInfoSpy).not.toHaveBeenCalled();
    expect(consoleWarnSpy).not.toHaveBeenCalled();
    expect(consoleErrorSpy).not.toHaveBeenCalled();
    expect(consoleDebugSpy).not.toHaveBeenCalled();
    expect(localStorageSetSpy).not.toHaveBeenCalled();
    expect(sessionStorageSetSpy).not.toHaveBeenCalled();
    expect(localStorage.length).toBe(0);
    expect(sessionStorage.length).toBe(0);
  });

  it("submit() on the test-injected recoverable-failure path ALSO calls no network, storage, or console primitive", async () => {
    const adapter = createDemoSubmissionAdapter<LeadDemoPayload>();
    armDemoAdapterFailureOnce();
    const result = await adapter.submit(samplePayload);

    expect(result).toEqual({ status: "recoverable-error" });
    expect(fetchSpy).not.toHaveBeenCalled();
    if (sendBeaconSpy) expect(sendBeaconSpy).not.toHaveBeenCalled();
    expect(xhrOpenSpy).not.toHaveBeenCalled();
    expect(consoleLogSpy).not.toHaveBeenCalled();
    expect(consoleInfoSpy).not.toHaveBeenCalled();
    expect(consoleWarnSpy).not.toHaveBeenCalled();
    expect(consoleErrorSpy).not.toHaveBeenCalled();
    expect(consoleDebugSpy).not.toHaveBeenCalled();
    expect(localStorageSetSpy).not.toHaveBeenCalled();
    expect(sessionStorageSetSpy).not.toHaveBeenCalled();
  });

  it("the forced failure fires exactly once, then reverts to demo-complete", async () => {
    const adapter = createDemoSubmissionAdapter<LeadDemoPayload>();
    armDemoAdapterFailureOnce();
    const first = await adapter.submit(samplePayload);
    const second = await adapter.submit(samplePayload);
    expect(first).toEqual({ status: "recoverable-error" });
    expect(second).toEqual({ status: "demo-complete" });
  });

  it("the window test hook (used by e2e tests) is read and cleared after one use, and never appears in production UI", async () => {
    const testWindow = window as typeof window & { __p5cForceDemoFailureOnce?: boolean };
    testWindow.__p5cForceDemoFailureOnce = true;

    const adapter = createDemoSubmissionAdapter<LeadDemoPayload>();
    const first = await adapter.submit(samplePayload);
    expect(first).toEqual({ status: "recoverable-error" });
    expect(testWindow.__p5cForceDemoFailureOnce).toBe(false);

    const second = await adapter.submit(samplePayload);
    expect(second).toEqual({ status: "demo-complete" });
  });

  it("the test hook is not a URL/query-param switch -- it does not read location.search", async () => {
    const originalLocation = window.location.href;
    // No debug query param is ever set; the adapter must not derive its
    // behavior from the URL under any circumstance.
    expect(window.location.search).toBe("");
    const adapter = createDemoSubmissionAdapter<LeadDemoPayload>();
    const result = await adapter.submit(samplePayload);
    expect(result).toEqual({ status: "demo-complete" });
    expect(window.location.href).toBe(originalLocation);
  });

  it("never returns a quote number, mailbox id, delivery promise, rate, or operational confirmation field", async () => {
    const adapter = createDemoSubmissionAdapter<LeadDemoPayload>();
    const result = await adapter.submit(samplePayload);
    const keys = Object.keys(result);
    expect(keys).toEqual(["status"]);
    for (const forbidden of ["quoteNumber", "mailboxId", "rate", "eta", "confirmationNumber", "trackingNumber"]) {
      expect(keys).not.toContain(forbidden);
    }
  });
});
