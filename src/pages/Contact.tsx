import { Box } from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import PageHeader from "../components/PageHeader";
import LinkCard from "../components/LinkCard";

export default function Contact() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in touch">
        The best way to reach me is through LinkedIn. My email and mobile
        number are shared on request.
      </PageHeader>
      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
        }}
      >
        <LinkCard
          title="LinkedIn"
          description="Connect or send me a message on my LinkedIn profile."
          href="https://www.linkedin.com/in/aqibbhat"
          icon={<LinkedInIcon />}
        />
        <LinkCard
          title="Email & phone"
          description="Shared on request through LinkedIn."
          href="https://www.linkedin.com/in/aqibbhat"
          icon={<MailOutlineIcon />}
        />
        <LinkCard
          title="Blog contact page"
          description="Drop a note through the contact form on my blog."
          href="https://aqibbhat.wordpress.com/contact/"
          icon={<ForumOutlinedIcon />}
        />
      </Box>
    </>
  );
}
