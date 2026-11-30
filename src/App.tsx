import { useEffect } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { Box, Container, CssBaseline } from "@mui/material";
import { Routes, Route, useLocation } from "react-router-dom";
import theme from "./theme";
import DrawerAppBar from "./components/DrawerAppBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";
import Bookshelf from "./pages/Bookshelf";
import Blogs from "./pages/Blogs";
import Podcasts from "./pages/Podcasts";

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <DrawerAppBar />
        <Container
          component="main"
          maxWidth="lg"
          key={pathname}
          className="page-enter"
          sx={{ flexGrow: 1, pt: { xs: 6, md: 10 } }}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/bookshelf" element={<Bookshelf />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/podcasts" element={<Podcasts />} />
          </Routes>
        </Container>
        <Footer />
      </Box>
    </ThemeProvider>
  );
}
