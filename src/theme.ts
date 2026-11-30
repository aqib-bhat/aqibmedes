import { alpha, createTheme } from "@mui/material/styles";

const accent = "#4FD1BE";
const accentAlt = "#B5C267";
const background = "#0A0E0D";
const surface = "#111716";
const border = "rgba(255, 255, 255, 0.08)";

export const accentGradient = `linear-gradient(135deg, ${accent} 0%, ${accentAlt} 100%)`;

const fontFamily = [
  '"Inter Variable"',
  "Inter",
  "-apple-system",
  "BlinkMacSystemFont",
  '"Segoe UI"',
  "Roboto",
  "sans-serif",
].join(",");

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: accent },
    secondary: { main: accentAlt },
    background: { default: background, paper: surface },
    divider: border,
    text: {
      primary: "#E6ECE9",
      secondary: "#97A39E",
    },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily,
    h1: { fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 1.05 },
    h2: { fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1 },
    h3: { fontWeight: 700, letterSpacing: "-0.025em" },
    h4: { fontWeight: 650, letterSpacing: "-0.02em" },
    h5: { fontWeight: 600, letterSpacing: "-0.015em" },
    h6: { fontWeight: 600, letterSpacing: "-0.01em" },
    subtitle1: { lineHeight: 1.6 },
    body1: { lineHeight: 1.7 },
    overline: { fontWeight: 600, letterSpacing: "0.14em" },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: background,
          backgroundImage: `radial-gradient(ellipse 80% 50% at 50% -10%, ${alpha(
            accent,
            0.14,
          )}, transparent 70%)`,
          backgroundAttachment: "fixed",
        },
        "::selection": { backgroundColor: alpha(accent, 0.35) },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 20 },
        outlined: {
          borderColor: border,
          "&:hover": { borderColor: alpha(accent, 0.5) },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          border: `1px solid ${border}`,
        },
      },
    },
    MuiLink: {
      defaultProps: { underline: "hover" },
    },
  },
});

export default theme;
