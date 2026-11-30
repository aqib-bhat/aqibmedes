import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { alpha } from "@mui/material/styles";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { accentGradient } from "../theme";

const drawerWidth = 280;
const navItems = [
  { name: "Home", route: "/" },
  { name: "About", route: "/about" },
  { name: "Resume", route: "/resume" },
  { name: "Contact", route: "/contact" },
  { name: "Bookshelf", route: "/bookshelf" },
  { name: "Blogs", route: "/blogs" },
  { name: "Podcasts", route: "/podcasts" },
];

function Brand() {
  return (
    <Box
      component={RouterLink}
      to="/"
      aria-label="Aqib Niaz Bhat, home"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        color: "text.primary",
        textDecoration: "none",
        flexGrow: 1,
      }}
    >
      <Box
        aria-hidden
        sx={{
          width: 34,
          height: 34,
          borderRadius: 2,
          display: "grid",
          placeItems: "center",
          background: accentGradient,
          color: "#0A0E0D",
          fontWeight: 800,
          fontSize: 14,
          letterSpacing: "-0.03em",
        }}
      >
        AB
      </Box>
      <Typography variant="subtitle1" component="span" sx={{ fontWeight: 650 }}>
        Aqib Niaz Bhat
      </Typography>
    </Box>
  );
}

export default function DrawerAppBar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { pathname } = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const isActive = (route: string) => pathname === route;

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={(theme) => ({
          backgroundColor: alpha(theme.palette.background.default, 0.72),
          backdropFilter: "saturate(180%) blur(14px)",
          borderBottom: `1px solid ${theme.palette.divider}`,
          color: "text.primary",
        })}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 64 } }}>
            <Brand />
            <Box
              component="nav"
              aria-label="Main"
              sx={{ display: { xs: "none", md: "flex" }, gap: 0.5 }}
            >
              {navItems.map((item) => {
                const active = isActive(item.route);
                return (
                  <Box
                    key={item.name}
                    component={RouterLink}
                    to={item.route}
                    aria-current={active ? "page" : undefined}
                    sx={(theme) => ({
                      px: 1.75,
                      py: 0.75,
                      borderRadius: 999,
                      fontSize: 14,
                      fontWeight: 500,
                      textDecoration: "none",
                      color: active ? "text.primary" : "text.secondary",
                      backgroundColor: active
                        ? alpha(theme.palette.common.white, 0.08)
                        : "transparent",
                      transition: "color 0.15s ease, background-color 0.15s ease",
                      "&:hover": {
                        color: "text.primary",
                        backgroundColor: alpha(theme.palette.common.white, 0.05),
                      },
                    })}
                  >
                    {item.name}
                  </Box>
                );
              })}
            </Box>
            <IconButton
              color="inherit"
              aria-label="open navigation menu"
              edge="end"
              onClick={handleDrawerToggle}
              sx={{ display: { md: "none" } }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>
      <Drawer
        anchor="right"
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
            backgroundColor: "background.default",
            borderLeft: 1,
            borderColor: "divider",
          },
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "flex-end", p: 1.5 }}>
          <IconButton aria-label="close navigation menu" onClick={handleDrawerToggle}>
            <CloseIcon />
          </IconButton>
        </Box>
        <List component="nav" aria-label="Main" sx={{ px: 1.5 }}>
          {navItems.map((item) => (
            <ListItemButton
              key={item.name}
              component={RouterLink}
              to={item.route}
              selected={isActive(item.route)}
              onClick={handleDrawerToggle}
              sx={{ borderRadius: 2, mb: 0.5 }}
            >
              <ListItemText
                primary={item.name}
                primaryTypographyProps={{ fontWeight: 600, fontSize: 18 }}
              />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </>
  );
}
