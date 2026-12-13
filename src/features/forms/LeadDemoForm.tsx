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
import { validateLeadDemoForm } from "./validation";
import { DEMO_COUNTRY_IDS, SERVICE_INTEREST_IDS, type DemoFormState, type FieldErrors, type LeadDemoPayload } from "./types";

interface LeadDemoFormProps {
  mode: "quote" | "contact";
  /** Id of the `DemoDisclosure` this form is programmatically associated with via `aria-describedby`. */
  disclosureId: string;
}

type FieldName = "fullName" | "phone" | "destinationCountry" | "serviceInterest" | "message" | "acknowledged";

const adapter = createDemoSubmissionAdapter<LeadDemoPayload>();

const FIELD_LABEL_KEYS: Record<FieldName, string> = {
  fullName: "forms.fields.fullName.label",
  phone: "forms.fields.phone.label",
  destinationCountry: "forms.fields.destinationCountry.label",
  serviceInterest: "forms.fields.serviceInterest.label",
  message: "forms.fields.message.label",
  acknowledged: "forms.acknowledgement",
};

/**
 * Client-only demo form shared by the quote and contact conversion pages.
 * Pure local state -- no context provider, no
 * external form library. Submission never leaves this component's own
 * `demo-adapter`, which is itself a pure, local, in-memory function (see
 * `src/features/forms/demo-adapter.ts`).
 */
export default function LeadDemoForm({ mode, disclosureId }: LeadDemoFormProps) {
  const t = useTranslations();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [destinationCountry, setDestinationCountry] = useState("");
  const [serviceInterest, setServiceInterest] = useState("");
  const [message, setMessage] = useState("");
  const [acknowledged, setAcknowledged] = useState(false);

  const [errors, setErrors] = useState<FieldErrors<LeadDemoPayload>>({});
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
    setPhone("");
    setDestinationCountry("");
    setServiceInterest("");
    setMessage("");
    setAcknowledged(false);
    setErrors({});
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (formState === "submitting" || formState === "validating") return;

    setFormState("validating");
    const { errors: fieldErrors, payload } = validateLeadDemoForm({
      mode,
      fullName,
      phone,
      destinationCountry: mode === "quote" ? destinationCountry : undefined,
      serviceInterest: mode === "quote" ? serviceInterest : undefined,
      message,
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

  const inputSx = {
    "& .MuiOutlinedInput-root": { borderRadius: "8px", minHeight: 44 },
  };

  return (
    <Box
      component="form"
      noValidate
      aria-label={t(`forms.${mode}.ariaLabel`)}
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

        {mode === "quote" && (
          <>
            <FormControl fullWidth required error={Boolean(errors.destinationCountry)} sx={inputSx}>
              <InputLabel id="lead-destination-country-label">{t("forms.fields.destinationCountry.label")}</InputLabel>
              <Select
                labelId="lead-destination-country-label"
                inputRef={(el: HTMLElement | null) => {
                  fieldRefs.current.destinationCountry = el;
                }}
                value={destinationCountry}
                label={t("forms.fields.destinationCountry.label")}
                onChange={(e) => setDestinationCountry(e.target.value)}
                aria-invalid={Boolean(errors.destinationCountry)}
              >
                {DEMO_COUNTRY_IDS.map((id) => (
                  <MenuItem key={id} value={id}>
                    {t(`forms.options.countries.${id}`)}
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText>{errors.destinationCountry ? t(`forms.errors.${errors.destinationCountry}`) : " "}</FormHelperText>
            </FormControl>

            <FormControl fullWidth required error={Boolean(errors.serviceInterest)} sx={inputSx}>
              <InputLabel id="lead-service-interest-label">{t("forms.fields.serviceInterest.label")}</InputLabel>
              <Select
                labelId="lead-service-interest-label"
                inputRef={(el: HTMLElement | null) => {
                  fieldRefs.current.serviceInterest = el;
                }}
                value={serviceInterest}
                label={t("forms.fields.serviceInterest.label")}
                onChange={(e) => setServiceInterest(e.target.value)}
                aria-invalid={Boolean(errors.serviceInterest)}
              >
                {SERVICE_INTEREST_IDS.map((id) => (
                  <MenuItem key={id} value={id}>
                    {t(`forms.options.services.${id}`)}
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText>{errors.serviceInterest ? t(`forms.errors.${errors.serviceInterest}`) : " "}</FormHelperText>
            </FormControl>
          </>
        )}

        <TextField
          inputRef={(el: HTMLInputElement | null) => {
            fieldRefs.current.message = el;
          }}
          label={t("forms.fields.message.label") + (mode === "quote" ? t("forms.fields.optionalSuffix") : "")}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          error={Boolean(errors.message)}
          aria-invalid={Boolean(errors.message)}
          helperText={errors.message ? t(`forms.errors.${errors.message}`) : " "}
          required={mode === "contact"}
          multiline
          minRows={3}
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
