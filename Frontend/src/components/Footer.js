import {
  Box,
  Container,
  Typography,
  Link,
  Stack,
  IconButton,
  Divider,
} from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";
import logo from "../assets/MainLogo.png"
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      id="contact"
      sx={{
        py: { xs: 8, md: 10 },
        background: "#0f172a",
        color: "#f3f4f6",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 6, md: 8 }}
          justifyContent="space-between"
          alignItems={{ xs: "center", md: "flex-start" }}
        >
      
          <Box sx={{ flex: 1.2, textAlign: { xs: "center", md: "left" } }}>
      
            <Box 
              sx={{ 
                display: "flex", 
                alignItems: "center", 
                justifyContent: { xs: "center", md: "flex-start" },
                gap: { xs: 1.5, sm: 2 },
                mb: 3 
              }}
            >
              <img
                src={logo}
                alt="Logo"
                style={{ 
                  height: 50, 
              
                  transition: "0.3s" 
                }}
              />
              <Box sx={{ minWidth: 0, textAlign: "left" }}>
                <Typography
                  sx={{ 
                    fontWeight: 700, 
                    lineHeight: 1.1,
                    fontSize: { xs: "0.95rem", sm: "1.1rem" },
                    color: "#fff",
                    letterSpacing: "0.5px"
                  }}
                >
                  BANGALORE
                </Typography>
                <Typography
                  sx={{ 
                    fontWeight: 600, 
                    letterSpacing: 1,
                    fontSize: { xs: "0.7rem", sm: "0.75rem" }, 
                    color: "#94a3b8",
                    whiteSpace: "nowrap"
                  }}
                >
                  TOP PU COLLEGE
                </Typography>
              </Box>
            </Box>

            <Typography variant="body2" sx={{ mb: 3, color: "#94a3b8", lineHeight: 1.7, maxWidth: 320 }}>
              Connecting students with premier educational institutions in Bengaluru. Your future starts with the right choice.
            </Typography>

            {/* SOCIAL ICONS */}
            <Stack direction="row" spacing={1.5} justifyContent={{ xs: "center", md: "flex-start" }}>
              {[InstagramIcon, FacebookIcon, LinkedInIcon, XIcon].map((Icon, index) => (
                <IconButton 
                  key={index}
                  size="small"
                  sx={{ 
                    color: "#cbd5e1", 
                    border: "1px solid rgba(255,255,255,0.1)",
                    "&:hover": { color: "#fff", bgcolor: "#4f46e5", borderColor: "#4f46e5" },
                    transition: "0.3s"
                  }}
                >
                  <Icon fontSize="inherit" />
                </IconButton>
              ))}
            </Stack>
          </Box>

          {/* LINKS COLUMNS */}
          <Stack 
            direction={{ xs: "column", sm: "row" }} 
            spacing={{ xs: 4, sm: 10 }} 
            sx={{ flex: 2, width: { xs: "100%", md: "auto" } }}
            justifyContent={{ xs: "center", md: "flex-end" }}
            textAlign={{ xs: "center", sm: "left" }}
          >
            {/* Campus Info */}
            <Box>
              <Typography sx={{ fontWeight: 700, mb: 3, fontSize: "0.85rem", letterSpacing: 1.5, color: "#6366f1", textTransform: "uppercase" }}>
                Campus Info
              </Typography>
              <Stack spacing={2}>
                {["Admission Policies", "Anti-Ragging", "FAQs", "Academic Regulations"].map((text) => (
                  <Link key={text} href="#" underline="none" sx={{ color: "#94a3b8", fontSize: "0.9rem", "&:hover": { color: "#fff" }, transition: "0.2s" }}>
                    {text}
                  </Link>
                ))}
              </Stack>
            </Box>

            {/* Contact Info */}
            <Box>
              <Typography sx={{ fontWeight: 700, mb: 3, fontSize: "0.85rem", letterSpacing: 1.5, color: "#6366f1", textTransform: "uppercase" }}>
                Contact Us
              </Typography>
              <Stack spacing={2}>
                <Typography sx={{ color: "#94a3b8", fontSize: "0.9rem" }}>
                  info@getmycollege.com
                </Typography>
                <Typography sx={{ color: "#94a3b8", fontSize: "0.9rem" }}>
                  +91 12345 67890
                </Typography>
                <Typography sx={{ color: "#94a3b8", fontSize: "0.9rem", maxWidth: 200 }}>
                  123 Education Lane, Bangalore, KA
                </Typography>
              </Stack>
            </Box>
          </Stack>
        </Stack>

        <Divider sx={{ mt: 8, mb: 4, borderColor: "rgba(255,255,255,0.05)" }} />

        <Typography variant="caption" sx={{ display: "block", textAlign: "center", color: "#64748b", letterSpacing: 0.5 }}>
          © {currentYear} GetMyCollege. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;