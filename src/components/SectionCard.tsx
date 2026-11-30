import { Paper, styled } from "@mui/material";
import { alpha } from "@mui/material/styles";
import type { Theme } from "@mui/material/styles";
import { Link as RouterLink } from "react-router-dom";

/** Shared look for bordered content surfaces. */
export const cardStyles = (theme: Theme) => ({
  position: "relative" as const,
  display: "block",
  padding: theme.spacing(3),
  borderRadius: theme.shape.borderRadius,
  border: `1px solid ${theme.palette.divider}`,
  backgroundColor: alpha(theme.palette.background.paper, 0.7),
  backdropFilter: "blur(6px)",
  textDecoration: "none",
  color: "inherit",
  transition: "border-color 0.2s ease, transform 0.2s ease, background-color 0.2s ease",
  [theme.breakpoints.up("md")]: {
    padding: theme.spacing(4),
  },
});

const interactiveStyles = (theme: Theme) => ({
  ...cardStyles(theme),
  "&:hover, &:focus-visible": {
    borderColor: alpha(theme.palette.primary.main, 0.45),
    backgroundColor: theme.palette.background.paper,
    transform: "translateY(-2px)",
  },
  "&:hover .card-arrow, &:focus-visible .card-arrow": {
    transform: "translate(3px, -3px)",
    color: theme.palette.primary.main,
  },
});

/** Bordered surface used for content blocks across pages. */
const SectionCard = styled(Paper)(({ theme }) => cardStyles(theme));
SectionCard.defaultProps = { elevation: 0 };

/** Card that is an internal (React Router) link. */
export const CardRouterLink = styled(RouterLink)(({ theme }) => interactiveStyles(theme));

/** Card that is an external link. */
export const CardAnchor = styled("a")(({ theme }) => interactiveStyles(theme));

export default SectionCard;
