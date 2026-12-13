import { describe, expect, it } from "vitest";
import {
  validateFullName,
  validatePhone,
  validateEmail,
  validateCountryOption,
  validateServiceOption,
  validateCity,
  validateMessage,
  validateOptionalShortText,
  validateAcknowledged,
  validateLeadDemoForm,
  validateRegistrationDemoForm,
} from "@/features/forms/validation";

/**
 * Pure validators cover empty/boundary/malformed/trimmed/allowed inputs.
 */
describe("validateFullName", () => {
  it("requires a value", () => expect(validateFullName("")).toBe("required"));
  it("requires a value after trimming whitespace-only input", () => expect(validateFullName("   ")).toBe("required"));
  it("rejects a single character", () => expect(validateFullName("A")).toBe("tooShort"));
  it("accepts the 2-character boundary", () => expect(validateFullName("Al")).toBeUndefined());
  it("accepts the 80-character boundary", () => expect(validateFullName("A".repeat(80))).toBeUndefined());
  it("rejects 81 characters", () => expect(validateFullName("A".repeat(81))).toBe("tooLong"));
  it("trims leading/trailing whitespace before checking length", () => expect(validateFullName("  Al  ")).toBeUndefined());
});

describe("validatePhone", () => {
  it("requires a value", () => expect(validatePhone("")).toBe("required"));
  it("rejects fewer than 7 characters", () => expect(validatePhone("12345")).toBe("tooShort"));
  it("accepts the 7-character boundary", () => expect(validatePhone("1234567")).toBeUndefined());
  it("accepts the 20-character boundary", () => expect(validatePhone("1".repeat(20))).toBeUndefined());
  it("accepts a realistic formatted phone", () => expect(validatePhone("+1 202 555 0100")).toBeUndefined());
  it("rejects letters", () => expect(validatePhone("abcdefgh")).toBe("invalidPhone"));
  it("rejects more than 20 characters", () => expect(validatePhone("1".repeat(21))).toBe("tooLong"));
});

describe("validateEmail", () => {
  it("is required by default", () => expect(validateEmail("")).toBe("required"));
  it("is optional when required: false", () => expect(validateEmail("", { required: false })).toBeUndefined());
  it("rejects a malformed address", () => expect(validateEmail("not-an-email")).toBe("invalidEmail"));
  it("accepts a conventional address", () => expect(validateEmail("demo@example.invalid")).toBeUndefined());
  it("rejects more than 254 characters", () => expect(validateEmail(`${"a".repeat(250)}@a.co`)).toBe("tooLong"));
});

describe("validateCountryOption / validateServiceOption", () => {
  it("requires a value", () => {
    expect(validateCountryOption(undefined)).toBe("required");
    expect(validateServiceOption("")).toBe("required");
  });
  it("rejects an id outside the approved list", () => {
    expect(validateCountryOption("atlantis")).toBe("invalidOption");
    expect(validateServiceOption("teleportation")).toBe("invalidOption");
  });
  it("accepts every approved id", () => {
    for (const id of ["venezuela", "colombia", "costa_rica"]) expect(validateCountryOption(id)).toBeUndefined();
    for (const id of [
      "air_freight",
      "ocean_freight",
      "door_to_door",
      "mailbox",
      "consolidation_storage",
      "domestic_ground_freight",
      "personal_shopper",
    ]) {
      expect(validateServiceOption(id)).toBeUndefined();
    }
  });
});

describe("validateCity", () => {
  it("requires a value, boundary 2/100", () => {
    expect(validateCity("")).toBe("required");
    expect(validateCity("A")).toBe("tooShort");
    expect(validateCity("AB")).toBeUndefined();
    expect(validateCity("A".repeat(100))).toBeUndefined();
    expect(validateCity("A".repeat(101))).toBe("tooLong");
  });
});

describe("validateMessage", () => {
  it("is required only when configured required", () => {
    expect(validateMessage("", { required: true })).toBe("required");
    expect(validateMessage("", { required: false })).toBeUndefined();
  });
  it("rejects more than 1000 characters", () => {
    expect(validateMessage("a".repeat(1000), { required: false })).toBeUndefined();
    expect(validateMessage("a".repeat(1001), { required: false })).toBe("tooLong");
  });
});

describe("validateOptionalShortText", () => {
  it("is always optional", () => expect(validateOptionalShortText("")).toBeUndefined());
  it("rejects more than 300 characters by default", () => {
    expect(validateOptionalShortText("a".repeat(300))).toBeUndefined();
    expect(validateOptionalShortText("a".repeat(301))).toBe("tooLong");
  });
});

describe("validateAcknowledged", () => {
  it("requires true", () => {
    expect(validateAcknowledged(false)).toBe("mustAcknowledge");
    expect(validateAcknowledged(true)).toBeUndefined();
  });
});

describe("validateLeadDemoForm", () => {
  it("quote mode requires destinationCountry and serviceInterest; message is optional", () => {
    const { errors } = validateLeadDemoForm({
      mode: "quote",
      fullName: "Demo User",
      phone: "+1 202 555 0100",
      destinationCountry: "",
      serviceInterest: "",
      message: "",
      acknowledged: true,
    });
    expect(errors.destinationCountry).toBe("required");
    expect(errors.serviceInterest).toBe("required");
    expect(errors.message).toBeUndefined();
  });

  it("contact mode requires message and does not validate destinationCountry/serviceInterest", () => {
    const { errors } = validateLeadDemoForm({
      mode: "contact",
      fullName: "Demo User",
      phone: "+1 202 555 0100",
      message: "",
      acknowledged: true,
    });
    expect(errors.message).toBe("required");
    expect(errors.destinationCountry).toBeUndefined();
    expect(errors.serviceInterest).toBeUndefined();
  });

  it("a fully valid quote submission has no errors and a trimmed, typed payload", () => {
    const { errors, payload } = validateLeadDemoForm({
      mode: "quote",
      fullName: "  Demo User  ",
      phone: " +1 202 555 0100 ",
      destinationCountry: "venezuela",
      serviceInterest: "air_freight",
      message: "",
      acknowledged: true,
    });
    expect(errors).toEqual({});
    expect(payload).toEqual({
      mode: "quote",
      fullName: "Demo User",
      phone: "+1 202 555 0100",
      destinationCountry: "venezuela",
      serviceInterest: "air_freight",
      message: "",
      acknowledged: true,
    });
  });

  it("requires the acknowledgement checkbox", () => {
    const { errors } = validateLeadDemoForm({
      mode: "contact",
      fullName: "Demo User",
      phone: "+1 202 555 0100",
      message: "Hello",
      acknowledged: false,
    });
    expect(errors.acknowledged).toBe("mustAcknowledge");
  });
});

describe("validateRegistrationDemoForm", () => {
  it("requires fullName, email, phone, countryOfResidence, city, acknowledged; address/referencePoint are optional", () => {
    const { errors } = validateRegistrationDemoForm({
      fullName: "",
      email: "",
      phone: "",
      countryOfResidence: "",
      city: "",
      acknowledged: false,
    });
    expect(errors.fullName).toBe("required");
    expect(errors.email).toBe("required");
    expect(errors.phone).toBe("required");
    expect(errors.countryOfResidence).toBe("required");
    expect(errors.city).toBe("required");
    expect(errors.acknowledged).toBe("mustAcknowledge");
    expect(errors.address).toBeUndefined();
    expect(errors.referencePoint).toBeUndefined();
  });

  it("a fully valid submission has no errors and a trimmed, typed payload with undefined optional fields when blank", () => {
    const { errors, payload } = validateRegistrationDemoForm({
      fullName: "Demo User",
      email: "demo@example.invalid",
      phone: "+1 202 555 0100",
      countryOfResidence: "colombia",
      city: "Demo City",
      address: "",
      referencePoint: "",
      acknowledged: true,
    });
    expect(errors).toEqual({});
    expect(payload.address).toBeUndefined();
    expect(payload.referencePoint).toBeUndefined();
  });

  it("preserves optional address/referencePoint when provided, trimmed", () => {
    const { payload } = validateRegistrationDemoForm({
      fullName: "Demo User",
      email: "demo@example.invalid",
      phone: "+1 202 555 0100",
      countryOfResidence: "colombia",
      city: "Demo City",
      address: "  Dirección demo — no real  ",
      referencePoint: "  Near the demo plaza  ",
      acknowledged: true,
    });
    expect(payload.address).toBe("Dirección demo — no real");
    expect(payload.referencePoint).toBe("Near the demo plaza");
  });

  it("rejects a malformed email", () => {
    const { errors } = validateRegistrationDemoForm({
      fullName: "Demo User",
      email: "not-an-email",
      phone: "+1 202 555 0100",
      countryOfResidence: "colombia",
      city: "Demo City",
      acknowledged: true,
    });
    expect(errors.email).toBe("invalidEmail");
  });

  it("never includes an identity document, passport, password, payment, or upload field in its input/payload shape", () => {
    const { payload } = validateRegistrationDemoForm({
      fullName: "Demo User",
      email: "demo@example.invalid",
      phone: "+1 202 555 0100",
      countryOfResidence: "colombia",
      city: "Demo City",
      acknowledged: true,
    });
    const keys = Object.keys(payload);
    for (const forbidden of ["password", "document", "passport", "card", "payment", "dob", "birthDate", "upload", "file"]) {
      expect(keys.map((k) => k.toLowerCase())).not.toContain(forbidden.toLowerCase());
    }
  });
});
