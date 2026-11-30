import type { ReactNode } from "react";
import { Box, Typography } from "@mui/material";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}

export default function PageHeader({ eyebrow, title, children }: PageHeaderProps) {
  return (
    <Box component="header" sx={{ mb: { xs: 5, md: 7 } }}>
      <Typography variant="overline" color="primary" component="p">
        {eyebrow}
      </Typography>
      <Typography
        variant="h2"
        component="h1"
        sx={{ fontSize: { xs: "2.25rem", md: "3rem" }, mb: children ? 2 : 0 }}
      >
        {title}
      </Typography>
      {children && (
        <Typography
          variant="subtitle1"
          color="text.secondary"
          component="div"
          sx={{ maxWidth: 640, fontSize: "1.1rem" }}
        >
          {children}
        </Typography>
      )}
    </Box>
  );
}
