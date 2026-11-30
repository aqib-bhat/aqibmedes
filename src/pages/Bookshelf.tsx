import { Box, Button, Chip, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import PageHeader from "../components/PageHeader";
import SectionCard from "../components/SectionCard";
import { machineLearning } from "../data/BookRecommendations";

const shelves = [{ name: "Machine Learning", books: machineLearning }];

export default function Bookshelf() {
  return (
    <>
      <PageHeader eyebrow="Reading" title="Bookshelf">
        Books that I have read, am reading, or recommend.
        <Chip label="Under construction" size="small" sx={{ ml: 1.5, verticalAlign: "middle" }} />
      </PageHeader>

      {shelves.map((shelf) => (
        <Box component="section" key={shelf.name} sx={{ mb: 6 }}>
          <Typography variant="h5" component="h2" sx={{ mb: 3 }}>
            {shelf.name}
          </Typography>
          <Box
            sx={{
              display: "grid",
              gap: 2,
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
            }}
          >
            {shelf.books.map((book) => (
              <SectionCard
                key={book.title}
                sx={{ display: "flex", flexDirection: "column", p: { xs: 3, md: 3 } }}
              >
                <Box
                  aria-hidden
                  sx={(theme) => ({
                    height: 6,
                    width: 40,
                    borderRadius: 999,
                    mb: 3,
                    background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${alpha(
                      theme.palette.secondary.main,
                      0.8,
                    )})`,
                  })}
                />
                <Typography variant="h6" component="h3" sx={{ lineHeight: 1.35, mb: 1 }}>
                  {book.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  {book.authors}
                </Typography>
                <Button
                  href={book.linkToBuy}
                  target="_blank"
                  rel="noopener"
                  size="small"
                  endIcon={<ArrowOutwardIcon fontSize="small" />}
                  sx={{ mt: "auto", alignSelf: "flex-start", px: 0, "&:hover": { background: "none" } }}
                >
                  Find it
                </Button>
              </SectionCard>
            ))}
          </Box>
        </Box>
      ))}
    </>
  );
}
