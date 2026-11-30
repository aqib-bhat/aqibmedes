import { Box, Typography } from "@mui/material";
import MicNoneOutlinedIcon from "@mui/icons-material/MicNoneOutlined";
import PageHeader from "../components/PageHeader";
import SectionCard from "../components/SectionCard";

export default function Podcasts() {
  return (
    <>
      <PageHeader eyebrow="Listening" title="Podcasts" />
      <SectionCard sx={{ textAlign: "center", py: { xs: 8, md: 10 }, borderStyle: "dashed" }}>
        <Box sx={{ color: "primary.main", mb: 2 }}>
          <MicNoneOutlinedIcon sx={{ fontSize: 40 }} />
        </Box>
        <Typography variant="h5" component="h2" gutterBottom>
          Coming soon
        </Typography>
        <Typography color="text.secondary">
          A list of podcasts I enjoy is on its way.
        </Typography>
      </SectionCard>
    </>
  );
}
