import { Box, Container, IconButton, Link, Stack, Typography } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{ borderTop: 1, borderColor: "divider", mt: { xs: 10, md: 14 }, py: 4 }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ justifyContent: "space-between", alignItems: { xs: "flex-start", sm: "center" } }}
        >
          <Typography variant="body2" color="text.secondary">
            © 2023–{new Date().getFullYear()} Aqib Niaz Bhat · Hosted on{" "}
            <Link href="https://pages.github.com/" target="_blank" rel="noopener" color="inherit">
              GitHub Pages
            </Link>{" "}
            ·{" "}
            <Link
              href="https://github.com/aqib-bhat/aqibmedes"
              target="_blank"
              rel="noopener"
              color="inherit"
            >
              Source code
            </Link>
          </Typography>
          <Stack direction="row" spacing={0.5} sx={{ ml: { xs: -1, sm: 0 } }}>
            <IconButton
              href="https://www.linkedin.com/in/aqibbhat"
              target="_blank"
              rel="noopener"
              aria-label="LinkedIn"
              size="small"
              sx={{ color: "text.secondary", "&:hover": { color: "text.primary" } }}
            >
              <LinkedInIcon fontSize="small" />
            </IconButton>
            <IconButton
              href="https://github.com/aqib-bhat"
              target="_blank"
              rel="noopener"
              aria-label="GitHub"
              size="small"
              sx={{ color: "text.secondary", "&:hover": { color: "text.primary" } }}
            >
              <GitHubIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
