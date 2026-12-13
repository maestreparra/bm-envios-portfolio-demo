import {
  DEMO_COUNTRY_IDS,
  SERVICE_INTEREST_IDS,
  type DemoCountryId,
  type FieldErrorCode,
  type FieldErrors,
  type LeadDemoPayload,
  type RegistrationDemoPayload,
  type ServiceInterestId,
} from "./types";

/**
 * Pure, deterministic, localization-free field validators. Every
 * validator trims the raw value before checking length,
 * so leading/trailing whitespace never counts toward a length boundary and
 * never alone satisfies "required". No network, storage, or DOM access.
 */

const PHONE_PATTERN = /^[0-9+()\-.\s]+$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateFullName(raw: string): FieldErrorCode | undefined {
  const value = raw.trim();
  if (value.length === 0) return "required";
  if (value.length < 2) return "tooShort";
  if (value.length > 80) return "tooLong";
  return undefined;
}

export function validatePhone(raw: string): FieldErrorCode | undefined {
  const value = raw.trim();
  if (value.length === 0) return "required";
  if (value.length < 7) return "tooShort";
  if (value.length > 20) return "tooLong";
  if (!PHONE_PATTERN.test(value)) return "invalidPhone";
  return undefined;
}

/** Email is only required for the registration form; pass `required: false` for any other context. */
export function validateEmail(raw: string, options: { required: boolean } = { required: true }): FieldErrorCode | undefined {
  const value = raw.trim();
  if (value.length === 0) return options.required ? "required" : undefined;
  if (value.length > 254) return "tooLong";
  if (!EMAIL_PATTERN.test(value)) return "invalidEmail";
  return undefined;
}

export function validateCountryOption(raw: string | undefined): FieldErrorCode | undefined {
  const value = (raw ?? "").trim();
  if (value.length === 0) return "required";
  if (!(DEMO_COUNTRY_IDS as readonly string[]).includes(value)) return "invalidOption";
  return undefined;
}

export function validateServiceOption(raw: string | undefined): FieldErrorCode | undefined {
  const value = (raw ?? "").trim();
  if (value.length === 0) return "required";
  if (!(SERVICE_INTEREST_IDS as readonly string[]).includes(value)) return "invalidOption";
  return undefined;
}

export function validateCity(raw: string): FieldErrorCode | undefined {
  const value = raw.trim();
  if (value.length === 0) return "required";
  if (value.length < 2) return "tooShort";
  if (value.length > 100) return "tooLong";
  return undefined;
}

/** Message is required for the contact form and optional for the quote form. */
export function validateMessage(raw: string, options: { required: boolean }): FieldErrorCode | undefined {
  const value = raw.trim();
  if (value.length === 0) return options.required ? "required" : undefined;
  if (value.length > 1000) return "tooLong";
  return undefined;
}

/** Address and reference point are always optional, max 300 characters. */
export function validateOptionalShortText(raw: string, maxLength = 300): FieldErrorCode | undefined {
  const value = raw.trim();
  if (value.length === 0) return undefined;
  if (value.length > maxLength) return "tooLong";
  return undefined;
}

export function validateAcknowledged(value: boolean): FieldErrorCode | undefined {
  return value === true ? undefined : "mustAcknowledge";
}

/** Raw, untrimmed form-field values for the quote/contact demo form, keyed like `LeadDemoPayload`. */
export interface LeadDemoFormInput {
  mode: "quote" | "contact";
  fullName: string;
  phone: string;
  destinationCountry?: string;
  serviceInterest?: string;
  message: string;
  acknowledged: boolean;
}

/**
 * Validates raw quote/contact input and returns both the field errors and
 * the trimmed, typed payload ready for the demo adapter. `destinationCountry`
 * and `serviceInterest` are validated only in "quote" mode; `message` is
 * required only in "contact" mode.
 */
export function validateLeadDemoForm(input: LeadDemoFormInput): {
  errors: FieldErrors<LeadDemoPayload>;
  payload: LeadDemoPayload;
} {
  const errors: FieldErrors<LeadDemoPayload> = {};

  const fullNameError = validateFullName(input.fullName);
  if (fullNameError) errors.fullName = fullNameError;

  const phoneError = validatePhone(input.phone);
  if (phoneError) errors.phone = phoneError;

  if (input.mode === "quote") {
    const countryError = validateCountryOption(input.destinationCountry);
    if (countryError) errors.destinationCountry = countryError;

    const serviceError = validateServiceOption(input.serviceInterest);
    if (serviceError) errors.serviceInterest = serviceError;
  }

  const messageError = validateMessage(input.message, { required: input.mode === "contact" });
  if (messageError) errors.message = messageError;

  const acknowledgedError = validateAcknowledged(input.acknowledged);
  if (acknowledgedError) errors.acknowledged = acknowledgedError;

  const payload: LeadDemoPayload = {
    mode: input.mode,
    fullName: input.fullName.trim(),
    phone: input.phone.trim(),
    ...(input.mode === "quote"
      ? {
          destinationCountry: (DEMO_COUNTRY_IDS as readonly string[]).includes((input.destinationCountry ?? "").trim())
            ? ((input.destinationCountry ?? "").trim() as DemoCountryId)
            : undefined,
          serviceInterest: (SERVICE_INTEREST_IDS as readonly string[]).includes((input.serviceInterest ?? "").trim())
            ? ((input.serviceInterest ?? "").trim() as ServiceInterestId)
            : undefined,
        }
      : {}),
    message: input.message.trim(),
    acknowledged: input.acknowledged,
  };

  return { errors, payload };
}

/** Raw, untrimmed form-field values for the mailbox registration demo form. */
export interface RegistrationDemoFormInput {
  fullName: string;
  email: string;
  phone: string;
  countryOfResidence?: string;
  city: string;
  address?: string;
  referencePoint?: string;
  acknowledged: boolean;
}

export function validateRegistrationDemoForm(input: RegistrationDemoFormInput): {
  errors: FieldErrors<RegistrationDemoPayload>;
  payload: RegistrationDemoPayload;
} {
  const errors: FieldErrors<RegistrationDemoPayload> = {};

  const fullNameError = validateFullName(input.fullName);
  if (fullNameError) errors.fullName = fullNameError;

  const emailError = validateEmail(input.email, { required: true });
  if (emailError) errors.email = emailError;

  const phoneError = validatePhone(input.phone);
  if (phoneError) errors.phone = phoneError;

  const countryError = validateCountryOption(input.countryOfResidence);
  if (countryError) errors.countryOfResidence = countryError;

  const cityError = validateCity(input.city);
  if (cityError) errors.city = cityError;

  const addressError = validateOptionalShortText(input.address ?? "", 300);
  if (addressError) errors.address = addressError;

  const referencePointError = validateOptionalShortText(input.referencePoint ?? "", 300);
  if (referencePointError) errors.referencePoint = referencePointError;

  const acknowledgedError = validateAcknowledged(input.acknowledged);
  if (acknowledgedError) errors.acknowledged = acknowledgedError;

  const countryValue = (input.countryOfResidence ?? "").trim();

  const payload: RegistrationDemoPayload = {
    fullName: input.fullName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    countryOfResidence: (DEMO_COUNTRY_IDS as readonly string[]).includes(countryValue) ? (countryValue as DemoCountryId) : undefined,
    city: input.city.trim(),
    address: input.address?.trim() ? input.address.trim() : undefined,
    referencePoint: input.referencePoint?.trim() ? input.referencePoint.trim() : undefined,
    acknowledged: input.acknowledged,
  };

  return { errors, payload };
}
