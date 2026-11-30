import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { styled } from "@mui/material";
import { alpha } from "@mui/material/styles";

const StyledAnchor = styled(Link)(({ theme }) => ({
  color: theme.palette.primary.main,
  fontWeight: 600,
  textDecoration: "none",
  backgroundImage: `linear-gradient(${alpha(theme.palette.primary.main, 0.4)}, ${alpha(
    theme.palette.primary.main,
    0.4,
  )})`,
  backgroundSize: "100% 1px",
  backgroundPosition: "0 100%",
  backgroundRepeat: "no-repeat",
  transition: "background-size 0.2s ease, color 0.2s ease",
  "&:hover": {
    color: theme.palette.secondary.main,
  },
}));

interface StyledLinkProps {
  to: string;
  children: ReactNode;
}

const StyledLink = ({ to, children }: StyledLinkProps) => {
  return <StyledAnchor to={to}>{children}</StyledAnchor>;
};

export { StyledLink };
