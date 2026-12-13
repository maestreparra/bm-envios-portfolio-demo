"use client";

import { useState, type SyntheticEvent } from "react";
import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import { faqItems } from "@/content/home";
import { bmColors } from "@/theme/theme";

export interface FaqAccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  /**
   * Optional explicit items with already-resolved (locale-specific) text --
   * used by the full FAQ page template, whose content lives in a typed
   * `src/content/pages/faq.ts` module rather than the message catalog.
   * When omitted, falls back to the original Home behavior (`faqItems` +
   * `faq.<id>.q`/`faq.<id>.a` message keys), unchanged.
   */
  items?: FaqAccordionItem[];
}

/**
 * FAQ accordion, shared by Home (preview) and the full FAQ page (full list).
 * Client Component so panel expand/collapse state (and its keyboard/ARIA
 * behavior, exercised by the required tests) works without a full page
 * reload; MUI's Accordion renders a native <button> for each summary and
 * manages aria-expanded/aria-controls automatically.
 */
export default function FaqAccordion({ items }: FaqAccordionProps = {}) {
  const t = useTranslations();
  const [expanded, setExpanded] = useState<string | false>(false);

  const resolvedItems: FaqAccordionItem[] =
    items ?? faqItems.map((item) => ({ id: item.id, question: t(`faq.${item.id}.q`), answer: t(`faq.${item.id}.a`) }));

  const handleChange = (panel: string) => (_event: SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box sx={{ bgcolor: bmColors.white, border: `1px solid ${bmColors.slate200}`, borderRadius: "12px", maxWidth: 760, mx: "auto", overflow: "hidden", width: "100%" }}>
      {resolvedItems.map((item) => {
        const isOpen = expanded === item.id;
        const summaryId = `${item.id}-summary`;
        const detailId = `${item.id}-detail`;

        return (
          <Accordion
            key={item.id}
            expanded={isOpen}
            onChange={handleChange(item.id)}
            disableGutters
            sx={{ borderBottom: `1px solid ${bmColors.slate200}`, "&:last-of-type": { borderBottom: "none" }, borderRadius: "0 !important" }}
          >
            <AccordionSummary
              id={summaryId}
              aria-controls={detailId}
              expandIcon={
                <Typography aria-hidden sx={{ color: bmColors.primary800, fontSize: "1.375rem", lineHeight: 1, userSelect: "none" }}>
                  {isOpen ? "−" : "+"}
                </Typography>
              }
              sx={{ px: 3, minHeight: 60, "& .MuiAccordionSummary-content": { my: 1.5 }, "&:focus-visible": { outline: `2px solid ${bmColors.primary800}`, outlineOffset: -2 } }}
            >
              <Typography sx={{ fontWeight: 600, fontSize: "0.9375rem", color: bmColors.slate950 }}>{item.question}</Typography>
            </AccordionSummary>
            {/* MUI's Accordion already wraps this in a labelled role="region" element. */}
            <AccordionDetails id={detailId} sx={{ px: 3, pb: 3, pt: 0 }}>
              <Typography sx={{ fontSize: "0.875rem", color: bmColors.slate600, lineHeight: 1.6 }}>{item.answer}</Typography>
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Box>
  );
}
