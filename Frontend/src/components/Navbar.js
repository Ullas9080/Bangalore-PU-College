import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SchoolIcon from "@mui/icons-material/School";
import LoginPopup from "./LoginPopup";

const navItems = ["Home", "About us", "Admission", "PU Stream", "Contact Us"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [Login,setLogin]=useState(false);
  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{ bgcolor: "#ffffff", color: "#111827" }}
      >
        <Toolbar sx={{ px: { xs: 2, md: 4 } }}>
          {/* Logo */}
          <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
            <SchoolIcon sx={{ color: "#4f46e5", mr: 1 }} />
            <Box>
              <Typography sx={{ fontWeight: 700 }}>Bangalore</Typography>
              <Typography sx={{ fontSize: "12px", color: "#6b7280" }}>
                Top PU College
              </Typography>
            </Box>
          </Box>

          {/* Desktop Menu */}
          <Box
            sx={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              display: { xs: "none", md: "flex" },
              gap: 4,
            }}
          >
            {navItems.map((item) => (
              <Typography
                key={item}
                sx={{
                  cursor: "pointer",
                  fontWeight: 500,
                  "&:hover": {
                    color: "#4f46e5",
                    textDecoration: "underline",
                  },
                }}
              >
                {item}
              </Typography>
            ))}
          </Box>

          {/* Desktop Button */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              ml: 3,
            }}
          >
            <Button
              variant="contained"
              sx={{
                bgcolor: "#4f46e5",
                borderRadius: "12px",
                px: 3,
                textTransform: "none",
                fontWeight: 600,
                "&:hover": { bgcolor: "#4338ca" },
              }}
              onClick={()=>setLogin(true)}
            >
              Login / Register
            </Button>
          </Box>
<LoginPopup open={Login} onClose={()=>setLogin(false)}/>
          {/* Mobile Menu Icon */}
          <IconButton
            sx={{ display: { xs: "flex", md: "none" } }}
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 250, p: 2 }}>
          <List>
            {navItems.map((item) => (
              <ListItem button key={item}>
                <ListItemText primary={item} />
              </ListItem>
            ))}
          </List>

          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 2,
              bgcolor: "#4f46e5",
              borderRadius: "10px",
              textTransform: "none",
            }}
            onClick={()=>setLogin(true)}
          >
         Login / Register
          </Button>
        </Box>
      </Drawer>
    </>
  );
}
