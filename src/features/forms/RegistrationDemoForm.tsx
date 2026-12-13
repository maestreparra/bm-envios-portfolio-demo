"use client";

import { useMemo, useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useTranslations } from "next-intl";
import { bmColors } from "@/theme/theme";
import { createDemoSubmissionAdapter } from "./demo-adapter";
import { validateRegistrationDemoForm } from "./validation";
import { DEMO_COUNTRY_IDS, type DemoFormState, type FieldErrors, type RegistrationDemoPayload } from "./types";

interface RegistrationDemoFormProps {
  /** Id of the `DemoDisclosure` this form is programmatically associated with via `aria-describedby`. */
  disclosureId: string;
}

type FieldName = "fullName" | "email" | "phone" | "countryOfResidence" | "city" | "address" | "referencePoint" | "acknowledged";

const adapter = createDemoSubmissionAdapter<RegistrationDemoPayload>();

const FIELD_LABEL_KEYS: Record<FieldName, string> = {
  fullName: "forms.fields.fullName.label",
  email: "forms.fields.email.label",
  phone: "forms.fields.phone.label",
  countryOfResidence: "forms.fields.countryOfResidence.label",
  city: "forms.fields.city.label",
  address: "forms.fields.address.label",
  referencePoint: "forms.fields.referencePoint.label",
  acknowledged: "forms.acknowledgement",
};

/**
 * Client-only mailbox registration demo form. No
 * identity document, passport, national identifier, payment/card data,
 * password, or upload field exists here or anywhere else in this module.
 */
export default function RegistrationDemoForm({ disclosureId }: RegistrationDemoFormProps) {
  const t = useTranslations();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryOfResidence, setCountryOfResidence] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [referencePoint, setReferencePoint] = useState("");
  const [acknowledged, setAcknowledged] = useState(false);

  const [errors, setErrors] = useState<FieldErrors<RegistrationDemoPayload>>({});
  const [formState, setFormState] = useState<DemoFormState>("idle");

  const fieldRefs = useRef<Partial<Record<FieldName, HTMLElement | null>>>({});
  const errorSummaryRef = useRef<HTMLDivElement | null>(null);
  const successHeadingRef = useRef<HTMLHeadingElement | null>(null);

  const errorEntries = useMemo(() => Object.entries(errors) as [FieldName, string][], [errors]);
  const hasErrors = errorEntries.length > 0;

  function focusField(name: FieldName) {
    fieldRefs.current[name]?.focus();
  }

  function resetFields() {
    setFullName("");
    setEmail("");
    setPhone("");
    setCountryOfResidence("");
    setCity("");
    setAddress("");
    setReferencePoint("");
    setAcknowledged(false);
    setErrors({});
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (formState === "submitting" || formState === "validating") return;

    setFormState("validating");
    const { errors: fieldErrors, payload } = validateRegistrationDemoForm({
      fullName,
      email,
      phone,
      countryOfResidence,
      city,
      address,
      referencePoint,
      acknowledged,
    });
    setErrors(fieldErrors);

    const invalidNames = Object.keys(fieldErrors) as FieldName[];
    if (invalidNames.length > 0) {
      setFormState("idle");
      requestAnimationFrame(() => {
        if (invalidNames.length > 1 && errorSummaryRef.current) {
          errorSummaryRef.current.focus();
        } else {
          focusField(invalidNames[0]!);
        }
      });
      return;
    }

    setFormState("submitting");
    const result = await adapter.submit(payload);
    if (result.status === "demo-complete") {
      resetFields();
      setFormState("demo-success");
      requestAnimationFrame(() => successHeadingRef.current?.focus());
    } else {
      setFormState("recoverable-error");
    }
  }

  function handleReset() {
    setFormState("idle");
  }

  if (formState === "demo-success") {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 2, py: 6, px: 3 }}>
        <CheckCircleIcon aria-hidden sx={{ fontSize: 56, color: bmColors.primary800 }} />
        <Typography
          component="h2"
          ref={successHeadingRef}
          tabIndex={-1}
          aria-live="polite"
          sx={{ fontWeight: 700, fontSize: "1.375rem", color: bmColors.slate950, outline: "none" }}
        >
          {t("forms.success.heading")}
        </Typography>
        <Typography sx={{ color: bmColors.slate600, fontSize: "0.9375rem", maxWidth: 480 }}>{t("forms.success.body")}</Typography>
        <Button variant="outlined" onClick={handleReset} sx={{ minHeight: 44, minWidth: 44 }}>
          {t("forms.success.resetAction")}
        </Button>
      </Box>
    );
  }

  const inputSx = { "& .MuiOutlinedInput-root": { borderRadius: "8px", minHeight: 44 } };

  return (
    <Box
      component="form"
      noValidate
      aria-label={t("forms.registration.ariaLabel")}
      aria-describedby={disclosureId}
      onSubmit={handleSubmit}
    >
      <Stack spacing={2}>
        {hasErrors && errorEntries.length > 1 && (
          <Alert severity="error" tabIndex={-1} ref={errorSummaryRef} aria-live="polite" sx={{ borderRadius: "8px" }}>
            <Typography sx={{ fontWeight: 600, fontSize: "0.8125rem", mb: 0.5 }}>{t("forms.error.summary")}</Typography>
            <Box component="ul" sx={{ pl: 2, m: 0 }}>
              {errorEntries.map(([name, code]) => (
                <li key={name}>
                  <Typography
                    component="button"
                    type="button"
                    onClick={() => focusField(name)}
                    sx={{ background: "none", border: "none", p: 0, cursor: "pointer", fontSize: "0.8125rem", color: "error.dark", textDecoration: "underline" }}
                  >
                    {t(FIELD_LABEL_KEYS[name])}
                    {": "}
                    {t(`forms.errors.${code}`)}
                  </Typography>
                </li>
              ))}
            </Box>
          </Alert>
        )}

        {formState === "recoverable-error" && (
          <Alert severity="error" aria-live="assertive" sx={{ borderRadius: "8px" }}>
            <Typography sx={{ fontSize: "0.875rem", mb: 1 }}>{t("forms.error.submission")}</Typography>
            <Button size="small" variant="outlined" onClick={() => setFormState("idle")} sx={{ minHeight: 44, minWidth: 44 }}>
              {t("forms.error.retryAction")}
            </Button>
          </Alert>
        )}

        <TextField
          inputRef={(el: HTMLInputElement | null) => {
            fieldRefs.current.fullName = el;
          }}
          label={t("forms.fields.fullName.label")}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={Boolean(errors.fullName)}
          aria-invalid={Boolean(errors.fullName)}
          helperText={errors.fullName ? t(`forms.errors.${errors.fullName}`) : " "}
          required
          fullWidth
          sx={inputSx}
        />

        <TextField
          inputRef={(el: HTMLInputElement | null) => {
            fieldRefs.current.email = el;
          }}
          type="email"
          label={t("forms.fields.email.label")}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={Boolean(errors.email)}
          aria-invalid={Boolean(errors.email)}
          helperText={errors.email ? t(`forms.errors.${errors.email}`) : " "}
          required
          fullWidth
          sx={inputSx}
        />

        <TextField
          inputRef={(el: HTMLInputElement | null) => {
            fieldRefs.current.phone = el;
          }}
          label={t("forms.fields.phone.label")}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          error={Boolean(errors.phone)}
          aria-invalid={Boolean(errors.phone)}
          helperText={errors.phone ? t(`forms.errors.${errors.phone}`) : " "}
          required
          fullWidth
          sx={inputSx}
        />

        <FormControl fullWidth required error={Boolean(errors.countryOfResidence)} sx={inputSx}>
          <InputLabel id="registration-country-label">{t("forms.fields.countryOfResidence.label")}</InputLabel>
          <Select
            labelId="registration-country-label"
            inputRef={(el: HTMLElement | null) => {
              fieldRefs.current.countryOfResidence = el;
            }}
            value={countryOfResidence}
            label={t("forms.fields.countryOfResidence.label")}
            onChange={(e) => setCountryOfResidence(e.target.value)}
            aria-invalid={Boolean(errors.countryOfResidence)}
          >
            {DEMO_COUNTRY_IDS.map((id) => (
              <MenuItem key={id} value={id}>
                {t(`forms.options.countries.${id}`)}
              </MenuItem>
            ))}
          </Select>
          <FormHelperText>{errors.countryOfResidence ? t(`forms.errors.${errors.countryOfResidence}`) : " "}</FormHelperText>
        </FormControl>

        <TextField
          inputRef={(el: HTMLInputElement | null) => {
            fieldRefs.current.city = el;
          }}
          label={t("forms.fields.city.label")}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          error={Boolean(errors.city)}
          aria-invalid={Boolean(errors.city)}
          helperText={errors.city ? t(`forms.errors.${errors.city}`) : " "}
          required
          fullWidth
          sx={inputSx}
        />

        <TextField
          inputRef={(el: HTMLInputElement | null) => {
            fieldRefs.current.address = el;
          }}
          label={t("forms.fields.address.label") + t("forms.fields.optionalSuffix")}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          error={Boolean(errors.address)}
          aria-invalid={Boolean(errors.address)}
          helperText={errors.address ? t(`forms.errors.${errors.address}`) : " "}
          fullWidth
          sx={inputSx}
        />

        <TextField
          inputRef={(el: HTMLInputElement | null) => {
            fieldRefs.current.referencePoint = el;
          }}
          label={t("forms.fields.referencePoint.label") + t("forms.fields.optionalSuffix")}
          value={referencePoint}
          onChange={(e) => setReferencePoint(e.target.value)}
          error={Boolean(errors.referencePoint)}
          aria-invalid={Boolean(errors.referencePoint)}
          helperText={errors.referencePoint ? t(`forms.errors.${errors.referencePoint}`) : " "}
          fullWidth
          sx={inputSx}
        />

        <FormControl required error={Boolean(errors.acknowledged)}>
          <FormControlLabel
            control={
              <Checkbox
                slotProps={{
                  input: {
                    ref: (el: HTMLInputElement | null) => {
                      fieldRefs.current.acknowledged = el;
                    },
                  },
                }}
                checked={acknowledged}
                onChange={(e) => setAcknowledged(e.target.checked)}
                sx={{ p: 1.25, minWidth: 44, minHeight: 44 }}
              />
            }
            label={t("forms.acknowledgement")}
          />
          <FormHelperText>{errors.acknowledged ? t(`forms.errors.${errors.acknowledged}`) : " "}</FormHelperText>
        </FormControl>

        <Button
          type="submit"
          variant="contained"
          disabled={formState === "submitting"}
          sx={{ minHeight: 44, minWidth: 44, alignSelf: "flex-start" }}
        >
          {formState === "submitting" ? t("forms.actions.submitting") : t("forms.actions.submit")}
        </Button>
      </Stack>
    </Box>
  );
}
