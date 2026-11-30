import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import EditNoteIcon from "@mui/icons-material/EditNote";
import { accentGradient } from "../theme";
import LinkCard from "../components/LinkCard";
import { experienceInfo } from "../data/ResumeData";

const sections = [
  {
    title: "About",
    description: "Who I am and what I care about beyond the keyboard.",
    to: "/about",
    icon: <PersonOutlineIcon />,
  },
  {
    title: "Resume",
    description: "A decade-plus of backend, platform and full-stack engineering.",
    to: "/resume",
    icon: <WorkOutlineIcon />,
  },
  {
    title: "Bookshelf",
    description: "Books I've read, am reading, and recommend.",
    to: "/bookshelf",
    icon: <MenuBookOutlinedIcon />,
  },
  {
    title: "Blogs",
    description: "Writing on tech and everything else.",
    to: "/blogs",
    icon: <EditNoteIcon />,
  },
];

export default function Home() {
  const current = experienceInfo[0];

  return (
    <>
      <Box
        component="section"
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr auto" },
          gap: { xs: 5, md: 8 },
          alignItems: "center",
          mb: { xs: 10, md: 14 },
        }}
      >
        <Box sx={{ order: { xs: 2, md: 1 } }}>
          <Chip
            size="small"
            label={`${current.title} · ${current.name}`}
            icon={
              <Box
                component="span"
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: "secondary.main",
                  boxShadow: (t) => `0 0 0 4px ${t.palette.secondary.main}33`,
                  ml: "10px !important",
                }}
              />
            }
            sx={{ mb: 3, color: "text.secondary" }}
          />
          <Typography
            variant="h1"
            sx={{ fontSize: { xs: "2.75rem", sm: "3.5rem", md: "4.5rem" }, mb: 3 }}
          >
            Hi, I&apos;m Aqib.
            <br />
            <Box
              component="span"
              sx={{
                background: accentGradient,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Software engineer.
            </Box>
          </Typography>
          <Typography
            variant="subtitle1"
            color="text.secondary"
            sx={{ fontSize: { xs: "1.1rem", md: "1.25rem" }, maxWidth: 560, mb: 4 }}
          >
            A software engineer by passion and profession, based in the Greater
            Vancouver Area. I build backend services, platforms and the
            occasional front end, and I like getting things done pragmatically.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <Button
              component={RouterLink}
              to="/resume"
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              sx={{ background: accentGradient, color: "#0A0E0D" }}
            >
              View resume
            </Button>
            <Button component={RouterLink} to="/contact" variant="outlined" size="large" color="inherit">
              Get in touch
            </Button>
          </Stack>
        </Box>
        <Box
          sx={{
            order: { xs: 1, md: 2 },
            justifySelf: { xs: "start", md: "end" },
            position: "relative",
            width: { xs: 140, md: 300 },
            aspectRatio: "1",
          }}
        >
          <Box
            aria-hidden
            sx={{
              position: "absolute",
              inset: "-12%",
              background: accentGradient,
              filter: "blur(60px)",
              opacity: 0.35,
              borderRadius: "50%",
            }}
          />
          <Box
            sx={{
              position: "relative",
              p: "3px",
              borderRadius: "50%",
              background: accentGradient,
              width: "100%",
              height: "100%",
            }}
          >
            <Box
              component="img"
              src="/aqibmedes/Aqib_DP.jpeg"
              alt="Portrait of Aqib Niaz Bhat"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "50%",
                display: "block",
                border: "4px solid",
                borderColor: "background.default",
              }}
            />
          </Box>
        </Box>
      </Box>

      <Box component="section" aria-labelledby="explore-heading">
        <Typography id="explore-heading" variant="overline" color="text.secondary" component="h2" sx={{ mb: 2 }}>
          Explore
        </Typography>
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
          }}
        >
          {sections.map((section) => (
            <LinkCard key={section.title} {...section} />
          ))}
        </Box>
      </Box>
    </>
  );
}
