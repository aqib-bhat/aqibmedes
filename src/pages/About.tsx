import { Box, Chip, Typography } from "@mui/material";
import PageHeader from "../components/PageHeader";
import SectionCard from "../components/SectionCard";
import { StyledLink } from "../components/StyledLink";

const interests = [
  "Sports",
  "Logic",
  "Science",
  "Engineering",
  "Education",
  "Humor, wit & comedy",
  "Mental & physical health",
  "Spirituality",
  "History",
  "Economics",
  "Justice",
];

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About" title="About me">
        A software engineer currently based in the Greater Vancouver Area in
        Canada.
      </PageHeader>

      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: { xs: "1fr", md: "3fr 2fr" },
          alignItems: "start",
        }}
      >
        <SectionCard>
          <Typography variant="body1" sx={{ fontSize: "1.075rem", mb: 2 }}>
            Software engineering has taught me a lot about how to get things
            done, and about life in general as well. I am also interested in a
            host of other things, from science and spirituality to sports and
            comedy.
          </Typography>
          <Typography variant="body1" sx={{ fontSize: "1.075rem", mb: 2 }}>
            Well, that covers almost everything! 😺 The thing is, if you care to
            find the beauty behind any thing, you will start to appreciate it.
            You also have to seek (and share) guidance to balance your thoughts
            and keep your biases in check.
          </Typography>
          <Typography variant="body1" color="text.secondary">
            For professional information, check the{" "}
            <StyledLink to="/resume">Resume</StyledLink> page.
          </Typography>
        </SectionCard>

        <SectionCard>
          <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
            Interests outside of work
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {interests.map((interest) => (
              <Chip key={interest} label={interest} />
            ))}
          </Box>
        </SectionCard>
      </Box>
    </>
  );
}
