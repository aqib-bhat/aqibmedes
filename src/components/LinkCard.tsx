import type { ReactNode } from "react";
import { Box, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { CardAnchor, CardRouterLink } from "./SectionCard";

interface LinkCardProps {
  title: string;
  description: ReactNode;
  icon: ReactNode;
  /** Internal route (React Router). */
  to?: string;
  /** External URL, opened in a new tab. */
  href?: string;
}

export default function LinkCard({ title, description, icon, to, href }: LinkCardProps) {
  const content = (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Box
          sx={(theme) => ({
            width: 44,
            height: 44,
            borderRadius: 2.5,
            display: "grid",
            placeItems: "center",
            color: "primary.main",
            backgroundColor: alpha(theme.palette.primary.main, 0.1),
            border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
          })}
        >
          {icon}
        </Box>
        <ArrowOutwardIcon
          className="card-arrow"
          fontSize="small"
          sx={{ color: "text.secondary", transition: "transform 0.2s ease, color 0.2s ease" }}
        />
      </Box>
      <Typography variant="h6" component="h3" gutterBottom>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
        {description}
      </Typography>
    </>
  );

  if (href) {
    return (
      <CardAnchor href={href} target="_blank" rel="noopener">
        {content}
      </CardAnchor>
    );
  }

  return <CardRouterLink to={to ?? "/"}>{content}</CardRouterLink>;
}
