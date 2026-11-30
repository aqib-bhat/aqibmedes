import { Box } from "@mui/material";
import EditNoteIcon from "@mui/icons-material/EditNote";
import CodeIcon from "@mui/icons-material/Code";
import PageHeader from "../components/PageHeader";
import LinkCard from "../components/LinkCard";

export default function Blogs() {
  return (
    <>
      <PageHeader eyebrow="Writing" title="Blogs">
        I write in two places: one for tech, and one for everything else.
      </PageHeader>
      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
        }}
      >
        <LinkCard
          title="Main blog"
          description="My main blog on WordPress: thoughts, ideas and life beyond code."
          href="https://aqibbhat.wordpress.com/"
          icon={<EditNoteIcon />}
        />
        <LinkCard
          title="Tech blog"
          description="Software engineering notes and write-ups on Hashnode."
          href="https://aqibmedes.hashnode.dev/"
          icon={<CodeIcon />}
        />
      </Box>
    </>
  );
}
