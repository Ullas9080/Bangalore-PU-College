import React, { useEffect, useState } from "react";
import logo from "../assets/MainLogo.png";
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LoginPopup from "./LoginPopup";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Admission", href: "#admission" },
  { label: "PU Stream", href: "#pu" },
  { label: "Contact Us", href: "#contact" },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <AppBar
        position="fixed"
       
        sx={{
          backgroundColor: scrolled ? "#ffffff" : "transparent",
          color: scrolled ? "#0f172a" : "#ffffff",
          transition: "all 0.35s ease",
          backdropFilter: scrolled ? "blur(8px)" : "none",
        }}
      >
        <Toolbar sx={{ height: 80, px: { xs: 2, md: 5 } }}>
          {/* LOGO */}
        
<Box sx={{ display: "flex", alignItems: "center", gap: { xs: 1, sm: 1.5 } }}>
  <img
    src={logo}
    alt="Logo"
    style={{ 
      height: 45, 
      transition: "0.3s" 
    }}
  
  />
  <Box sx={{ minWidth: 0 }}>
    <Typography
      sx={{ 
        fontWeight: 700, 
        lineHeight: 1.1,
        fontSize: { xs: "0.85rem", sm: "1rem" } 
      }}
    >
      BANGALORE
    </Typography>
    <Typography
      sx={{ 
        fontWeight: 600, 
        letterSpacing: 0.5,
        fontSize: { xs: "0.65rem", sm: "0.75rem" }, 
        whiteSpace: "nowrap"
      }}
    >
      TOP PU COLLEGE
    </Typography>
  </Box>
</Box>

          {/* DESKTOP MENU */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", md: "flex" },
              justifyContent: "center",
              gap: 1,
            }}
          >
            {navItems.map((item) => (
              <Button
                key={item.label}
                href={item.href}
                sx={{
                  color: scrolled ? "#0f172a" : "#ffffff",
                  fontWeight: 500,
                  textTransform: "none",
                  px: 2,
                  "&:hover": {
                    color: "#7c3aed",
                    backgroundColor: "transparent",
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {/* DESKTOP CTA */}
          <Box sx={{ display: { xs: "none", md: "block" } }}>
            <Button
              onClick={() => setLoginOpen(true)}
              sx={{
                px: 3,
                py: 1,
                borderRadius: 2,
                fontWeight: 600,
                textTransform: "none",
                color: "#fff",
                background: "linear-gradient(135deg,#7c3aed,#5b21b6)",
                "&:hover": {
                  background: "linear-gradient(135deg,#6d28d9,#4c1d95)",
                },
              }}
            >
              Apply Now
            </Button>
          </Box>

          {/* MOBILE MENU ICON */}
          <IconButton
            onClick={() => setDrawerOpen(true)}
            sx={{
              display: { xs: "flex", md: "none" },
              color: scrolled ? "#0f172a" : "#ffffff",
              ml: "auto",
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* LOGIN POPUP */}
      <LoginPopup open={loginOpen} onClose={() => setLoginOpen(false)} />

      {/* MOBILE DRAWER */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 320,
            bgcolor: "#0f172a",
            color: "#e5e7eb",
          },
        }}
      >
        <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
          <Box sx={{ p: 2, textAlign: "center", bgcolor: "#ffffff" }}>
            <img src={logo} alt="Logo" style={{ height: 55 }} />
          </Box>

          <Divider />

          <List sx={{ p: 2 }}>
            {navItems.map((item) => (
              <ListItem key={item.label} disablePadding>
                <ListItemButton
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  sx={{
                    borderRadius: 2,
                    "&:hover": { bgcolor: "#1e293b" },
                  }}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Box sx={{ p: 2 }}>
            <Button
              fullWidth
              onClick={() => {
                setLoginOpen(true);
                setDrawerOpen(false);
              }}
              sx={{
                py: 1.2,
                borderRadius: 2,
                fontWeight: 600,
                color: "#fff",
                background: "linear-gradient(135deg,#7c3aed,#5b21b6)",
              }}
            >
              Apply Now
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
