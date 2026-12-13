/**
 * Typed form contract. Every conversion form (quote, contact,
 * mailbox registration) is built from these types.
 *
 * Hard invariant: nothing in this module, or in any module that consumes
 * it, may call fetch/XHR/sendBeacon/a Server Action, or write to
 * cookies/localStorage/sessionStorage/IndexedDB/CacheStorage/the
 * filesystem/the console. Payloads exist only as transient in-memory
 * component state.
 */

/** The seven approved service-of-interest option ids, identical to the service-detail route keys. */
export const SERVICE_INTEREST_IDS = [
  "air_freight",
  "ocean_freight",
  "door_to_door",
  "mailbox",
  "consolidation_storage",
  "domestic_ground_freight",
  "personal_shopper",
] as const;
export type ServiceInterestId = (typeof SERVICE_INTEREST_IDS)[number];

/** The three approved destination/residence country option ids. */
export const DEMO_COUNTRY_IDS = ["venezuela", "colombia", "costa_rica"] as const;
export type DemoCountryId = (typeof DEMO_COUNTRY_IDS)[number];

/**
 * Shared payload shape for the quote and contact demo forms.
 * `destinationCountry` and `serviceInterest` are required for
 * "quote" and absent for "contact"; `message` is required for "contact" and
 * optional (may be an empty string) for "quote".
 */
export interface LeadDemoPayload {
  readonly mode: "quote" | "contact";
  readonly fullName: string;
  readonly phone: string;
  readonly destinationCountry?: DemoCountryId;
  readonly serviceInterest?: ServiceInterestId;
  readonly message: string;
  readonly acknowledged: boolean;
}

/** Payload shape for the mailbox registration demo form. */
export interface RegistrationDemoPayload {
  readonly fullName: string;
  readonly email: string;
  readonly phone: string;
  readonly countryOfResidence?: DemoCountryId;
  readonly city: string;
  readonly address?: string;
  readonly referencePoint?: string;
  readonly acknowledged: boolean;
}

/**
 * Per-field validation error codes. A form component maps each code to a
 * localized message via `forms.errors.<code>` in `src/messages/{es,en}.json`
 * -- validators stay pure TypeScript with no i18n dependency.
 */
export type FieldErrorCode =
  | "required"
  | "tooShort"
  | "tooLong"
  | "invalidPhone"
  | "invalidEmail"
  | "invalidOption"
  | "mustAcknowledge";

/** Field-keyed validation errors for a given payload shape. */
export type FieldErrors<T> = Partial<Record<keyof T, FieldErrorCode>>;

/**
 * The demo adapter never returns a quote number, mailbox id, delivery
 * promise, callback promise, rate, or operational confirmation -- only
 * whether the local, in-browser demonstration completed or hit the
 * test-injected recoverable failure path.
 */
export type DemoSubmissionResult = { readonly status: "demo-complete" } | { readonly status: "recoverable-error" };

/**
 * A small, replaceable interface a future production adapter can implement
 * in place of the demo adapter without any change to the form components
 * that call it.
 */
export interface DemoSubmissionAdapter<T> {
  submit(payload: Readonly<T>): Promise<DemoSubmissionResult>;
}

/** The five states a demo form's interaction can be in. */
export type DemoFormState = "idle" | "validating" | "submitting" | "demo-success" | "recoverable-error";
