import type { ReactNode } from "react";
import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import TranslateIcon from "@mui/icons-material/Translate";
import {
  experienceInfo,
  skills,
  education,
  certifications,
  languages,
  testScores,
} from "../data/ResumeData";
import PageHeader from "../components/PageHeader";
import SectionCard from "../components/SectionCard";

const sectionLinks = [
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "more", label: "Certifications & more" },
];

/** Split a comma-separated list, ignoring commas inside parentheses. */
function splitList(value: string): string[] {
  const items: string[] = [];
  let depth = 0;
  let current = "";
  for (const char of value) {
    if (char === "(") depth++;
    if (char === ")") depth--;
    if (char === "," && depth === 0) {
      items.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  if (current.trim()) items.push(current.trim());
  return items;
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <Box component="section" id={id} aria-labelledby={`${id}-heading`} sx={{ scrollMarginTop: 96, mb: { xs: 8, md: 10 } }}>
      <Typography id={`${id}-heading`} variant="h4" component="h2" sx={{ mb: 3, fontSize: { xs: "1.6rem", md: "2rem" } }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

function Fact({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-start", color: "text.secondary" }}>
      <Box sx={{ color: "primary.main", display: "flex", mt: "2px" }}>{icon}</Box>
      <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
        {children}
      </Typography>
    </Stack>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <Box component="ul" sx={{ m: 0, pl: 2.5, color: "text.secondary", "& li": { mb: 0.75, pl: 0.5 }, "& li::marker": { color: "primary.main" } }}>
      {items.map((item) => (
        <Typography component="li" variant="body1" key={item}>
          {item}
        </Typography>
      ))}
    </Box>
  );
}

export default function Resume() {
  return (
    <>
      <PageHeader eyebrow="Resume" title="Experience & skills">
        A software engineer with over ten years of experience, skills, and a
        strong work ethic.
      </PageHeader>

      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
          alignItems: "start",
          mb: 4,
        }}
      >
        <SectionCard>
          <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
            Professional bio
          </Typography>
          <Stack spacing={2} sx={{ color: "text.secondary" }}>
            <Typography variant="body1">
              I am a software engineer with over ten years of experience working
              in multiple business domains and locations. I have worked in big
              and small companies, hence able to thrive in different
              environments.
            </Typography>
            <Typography variant="body1">
              I have done full-stack work but focussed more on the backend, set
              up infrastructure, written automation and integration tests,
              created dashboards and alarms, been on-call, performed project
              planning, code reviews, blameless investigations of incidents, and
              handled communications. I have worked on performance optimization
              of software applications and improving the UI/UX. I love learning
              new technologies and getting things done pragmatically.
            </Typography>
            <Typography variant="body1">
              I have been a part of and led small and big projects. I get
              involved in all aspects of software engineering, from
              understanding the business domain and synthesizing requirements to
              making the developer experience better while ensuring the sound
              monitoring of systems. I like to take ownership while building
              good relationships. I have implemented software services and
              handled the testing and DevOps/SRE aspects. Hence, coordinating
              with the Product/QA/DevOps/Other teams and customers is something
              that I do promptly and respectfully. I like to ensure clarity and
              the application of principles in a balanced way so that everyone,
              from a newcomer to an experienced person, the on-call engineer to
              the customer, all have a delightful experience.
            </Typography>
          </Stack>
        </SectionCard>

        <SectionCard sx={{ position: { md: "sticky" }, top: { md: 96 } }}>
          <Stack spacing={2}>
            <Fact icon={<PlaceOutlinedIcon fontSize="small" />}>
              Greater Vancouver Area, BC, Canada
            </Fact>
            <Fact icon={<BadgeOutlinedIcon fontSize="small" />}>
              Permanent Resident of Canada
            </Fact>
            <Fact icon={<MailOutlineIcon fontSize="small" />}>
              Email and mobile number available on request
            </Fact>
          </Stack>
          <Button
            href="https://www.linkedin.com/in/aqibbhat/"
            target="_blank"
            rel="noopener"
            variant="outlined"
            color="inherit"
            fullWidth
            startIcon={<LinkedInIcon />}
            sx={{ mt: 3 }}
          >
            LinkedIn profile
          </Button>
        </SectionCard>
      </Box>

      <Box
        component="nav"
        aria-label="Resume sections"
        sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: { xs: 8, md: 10 } }}
      >
        {sectionLinks.map((link) => (
          <Chip key={link.id} label={link.label} component="a" href={`#${link.id}`} clickable />
        ))}
      </Box>

      <Section id="experience" title="Experience">
        <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0 }}>
          {experienceInfo.map((item, index) => (
            <Box
              component="li"
              key={`${item.name}-${item.from}`}
              sx={(theme) => ({
                position: "relative",
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "200px 1fr" },
                gap: { xs: 1, md: 4 },
                pl: { xs: 4, md: 0 },
                pb: index === experienceInfo.length - 1 ? 0 : 5,
                "&::before": {
                  content: '""',
                  position: "absolute",
                  left: { xs: 5, md: 205 },
                  top: 8,
                  width: 11,
                  height: 11,
                  borderRadius: "50%",
                  backgroundColor: index === 0 ? theme.palette.secondary.main : theme.palette.background.default,
                  border: `2px solid ${index === 0 ? theme.palette.secondary.main : alpha(theme.palette.primary.main, 0.6)}`,
                  boxShadow: index === 0 ? `0 0 0 4px ${alpha(theme.palette.secondary.main, 0.2)}` : "none",
                  zIndex: 1,
                },
                "&::after":
                  index === experienceInfo.length - 1
                    ? undefined
                    : {
                        content: '""',
                        position: "absolute",
                        left: { xs: 10, md: 210 },
                        top: 22,
                        bottom: 0,
                        width: "1px",
                        backgroundColor: theme.palette.divider,
                      },
              })}
            >
              <Typography variant="body2" color="text.secondary" sx={{ pt: "3px", fontVariantNumeric: "tabular-nums" }}>
                {item.from} — {item.to}
              </Typography>
              <Box sx={{ pl: { md: 4 } }}>
                <Typography variant="h6" component="h3">
                  {item.title}
                </Typography>
                <Typography variant="subtitle1" sx={{ color: "primary.main", fontWeight: 500 }}>
                  {item.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                  {item.location}
                </Typography>
                <Bullets items={item.details} />
              </Box>
            </Box>
          ))}
        </Box>
      </Section>

      <Section id="skills" title="Skills">
        <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" } }}>
          {skills.map((skill) => (
            <SectionCard key={skill.type} sx={{ p: { xs: 2.5, md: 3 } }}>
              <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 600, mb: 1.5 }}>
                {skill.type}
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                {splitList(skill.examples).map((example) => (
                  <Chip key={example} label={example} size="small" />
                ))}
              </Box>
            </SectionCard>
          ))}
        </Box>
      </Section>

      <Section id="education" title="Education">
        <Stack spacing={2}>
          {education.map((item) => (
            <SectionCard key={item.degreeName}>
              <Stack
                direction={{ xs: "column", md: "row" }}
                spacing={{ xs: 1, md: 3 }}
                sx={{ justifyContent: "space-between", mb: 2 }}
              >
                <Stack direction="row" spacing={2}>
                  <Box sx={{ color: "primary.main", display: "flex", mt: "4px" }}>
                    <SchoolOutlinedIcon />
                  </Box>
                  <Box>
                    <Typography variant="h6" component="h3">
                      {item.degreeName}, {item.concentration}
                    </Typography>
                    <Typography variant="subtitle1" sx={{ color: "primary.main", fontWeight: 500 }}>
                      {item.institute}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.location}
                    </Typography>
                  </Box>
                </Stack>
                <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: "nowrap", pl: { xs: 5, md: 0 } }}>
                  {item.start} — {item.end}
                </Typography>
              </Stack>
              <Bullets items={item.details} />
            </SectionCard>
          ))}
        </Stack>
      </Section>

      <Section id="more" title="Certifications & more">
        <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" } }}>
          <SectionCard sx={{ gridRow: { md: "span 2" } }}>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mb: 2.5 }}>
              <WorkspacePremiumOutlinedIcon color="primary" />
              <Typography variant="h6" component="h3">
                Certifications
              </Typography>
            </Stack>
            <Stack spacing={2.5}>
              {certifications.map((item) => (
                <Box key={item.name}>
                  <Typography variant="body1" sx={{ fontWeight: 600, lineHeight: 1.4 }}>
                    {item.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.issuingAuthority} · {item.issueDate}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </SectionCard>

          <SectionCard>
            <Typography variant="h6" component="h3" sx={{ mb: 2.5 }}>
              Test scores
            </Typography>
            <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: "repeat(3, 1fr)" }}>
              {testScores.map((item) => (
                <Box key={item.name}>
                  <Typography variant="h5" component="p" sx={{ fontVariantNumeric: "tabular-nums" }}>
                    {item.result.replace("Overall band ", "")}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.name}
                  </Typography>
                </Box>
              ))}
            </Box>
          </SectionCard>

          <SectionCard>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mb: 2 }}>
              <TranslateIcon color="primary" />
              <Typography variant="h6" component="h3">
                Languages
              </Typography>
            </Stack>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {languages.map((language) => (
                <Chip key={language} label={language} />
              ))}
            </Box>
          </SectionCard>
        </Box>
      </Section>
    </>
  );
}
