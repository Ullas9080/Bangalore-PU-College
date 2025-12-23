import { useEffect, useState } from "react";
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
  useTheme,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LoginPopup from "./LoginPopup";

const navItems = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#introduction" },

  { label: "PU Stream", href: "#stream" },
  { label: "Admission", href: "#admission" },
  { label: "Contact Us", href: "#admission" },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleApplyClick = () => {
      setOpenLogin(true);
  };

  const handleCloseLogin = () => {
    setOpenLogin(false);
    localStorage.setItem("isLogin", "true");
  };

  const bgColor = isMobile ? "#ffffff" : scrolled ? "#ffffff" : "transparent";
  const textColor = isMobile ? "#0f172a" : scrolled ? "#0f172a" : "#ffffff";

  return (
    <>
      <AppBar
        position="fixed"
        elevation={isMobile || scrolled ? 2 : 0}
        sx={{
          backgroundColor: bgColor,
          color: textColor,
          transition: "all 0.35s ease",
          backdropFilter: !isMobile && scrolled ? "blur(8px)" : "none",
        }}
      >
        <Toolbar sx={{ height: 80, px: { xs: 2, md: 5 } }}>
          {/* LOGO */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <img src={logo} alt="Logo" style={{ height: 45 }} />
            <Box>
              <Typography sx={{ fontWeight: 700, lineHeight: 1 }}>
                BANGALORE
              </Typography>
              <Typography sx={{ fontSize: "0.75rem", fontWeight: 600 }}>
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
                  color: textColor,
                  fontWeight: 500,
                  textTransform: "none",
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {/* DESKTOP APPLY */}
          <Box sx={{ display: { xs: "none", md: "block" } }}>
            <Button
              onClick={handleApplyClick}
              sx={{
                px: 3,
                py: 1,
                borderRadius: 2,
                fontWeight: 600,
                textTransform: "none",
                color: "#fff",
                background: "linear-gradient(135deg,#7c3aed,#5b21b6)",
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
              color: "#0f172a",
              ml: "auto",
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* MOBILE DRAWER */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 320 } }}
      >
        <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
          <Box sx={{ p: 2, display: "flex", alignItems: "center", gap: 1 }}>
            <img src={logo} alt="Logo" style={{ height: 50 }} />
            <Box>
              <Typography fontWeight={700}>BANGALORE</Typography>
              <Typography fontSize="0.75rem">TOP PU COLLEGE</Typography>
            </Box>
          </Box>

          <Divider />

          <List sx={{ p: 2 }}>
            {navItems.map((item) => (
              <ListItem key={item.label} disablePadding>
                <ListItemButton
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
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
                setDrawerOpen(false);
                handleApplyClick();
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

      {/* LOGIN POPUP */}
      <LoginPopup isOpen={openLogin} onClose={handleCloseLogin} />
    </>
  );
}
