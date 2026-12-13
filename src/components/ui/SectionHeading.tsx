import { Typography } from "@mui/material";
import { bmColors } from "@/theme/theme";

export default function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <Typography
      component="h2"
      sx={{
        fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
        fontWeight: 700,
        fontSize: "1.625rem",
        color: bmColors.slate950,
        textAlign: "center",
      }}
    >
      {children}
    </Typography>
  );
}
