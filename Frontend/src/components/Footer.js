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
import logo from "../assets/MainLogo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      id="contact"
      sx={{
        py: { xs: 7, md: 9 },
        background: "#0f172a",
        color: "#e2e8f0",
      }}
    >
      <Container>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 2, md: 4 }}
          justifyContent="space-between"
          alignItems={{ xs: "center", md: "flex-start" }}
        >
          {/* Logo & About */}
          <Box sx={{ textAlign: { xs: "center", md: "left" }, maxWidth: { md: 360 } }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: { xs: "center", md: "flex-start" },
                gap: 2,
                mb: 3,
              }}
            >
              <Box
                component="img"
                src={logo}
                alt="GetMyCollege Logo"
                sx={{ height: 48, borderRadius: 1 }}
              />
              <Box>
                <Typography
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: "1.1rem", sm: "1.25rem" },
                    color: "#ffffff",
                    letterSpacing: "0.5px",
                    lineHeight: 1,
                  }}
                >
                  BANGALORE
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: "0.75rem", sm: "0.8rem" },
                    color: "#94a3b8",
                    letterSpacing: "1px",
                  }}
                >
                  TOP PU COLLEGE
                </Typography>
              </Box>
            </Box>

            <Typography
              variant="body2"
              sx={{
                color: "#94a3b8",
                lineHeight: 1.7,
                mb: 3,
                fontSize: "0.95rem",
              }}
            >
              Connecting students with premier pre-university colleges in Bengaluru. Your path to excellence begins here.
            </Typography>

            {/* Social Icons */}
            <Stack direction="row" spacing={1.5} justifyContent={{ xs: "center", md: "flex-start" }}>
              {[InstagramIcon, FacebookIcon, LinkedInIcon, XIcon].map((Icon, index) => (
                <IconButton
                  key={index}
                  size="small"
                  aria-label={Icon.displayName}
                  sx={{
                    color: "#cbd5e1",
                    border: "1px solid rgba(124, 58, 237, 0.2)",
                    "&:hover": {
                      color: "#ffffff",
                      bgcolor: "primary.main",
                      borderColor: "primary.main",
                    },
                  }}
                >
                  <Icon fontSize="small" />
                </IconButton>
              ))}
            </Stack>
          </Box>

          {/* Links & Contact */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 5, sm: 10 }}
            justifyContent={{ xs: "center", md: "flex-end" }}
            textAlign={{ xs: "center", sm: "left" }}
          >
            {/* Campus Info */}
            <Box>
              <Typography
                sx={{
                  fontWeight: 700,
                  mb: 2.5,
                  fontSize: "0.85rem",
                  letterSpacing: "1.5px",
                  color: "primary.light",
                  textTransform: "uppercase",
                }}
              >
                Campus Info
              </Typography>
              <Stack spacing={1.8}>
                {["Admission Policies", "Anti-Ragging", "FAQs", "Academic Regulations"].map((text) => (
                  <Link
                    key={text}
                    href="#"
                    underline="none"
                    sx={{
                      color: "#94a3b8",
                      fontSize: "0.92rem",
                      "&:hover": { color: "#ffffff" },
                    }}
                  >
                    {text}
                  </Link>
                ))}
              </Stack>
            </Box>

            {/* Contact Info */}
            <Box>
              <Typography
                sx={{
                  fontWeight: 700,
                  mb: 2.5,
                  fontSize: "0.85rem",
                  letterSpacing: "1.5px",
                  color: "primary.light",
                  textTransform: "uppercase",
                }}
              >
                Contact Us
              </Typography>
              <Stack spacing={1.8}>
                <Typography sx={{ color: "#94a3b8", fontSize: "0.92rem" }}>
                  info@getmycollege.com
                </Typography>
                <Typography sx={{ color: "#94a3b8", fontSize: "0.92rem" }}>
                  +91 8867325152
                </Typography>
                <Typography sx={{ color: "#94a3b8", fontSize: "0.92rem", maxWidth: 220 }}>
                GetMyCollege, Basavanagudi Circle,<br />
                Bangalore, Karnataka-560004
                </Typography>
              </Stack>
            </Box>
          </Stack>
        </Stack>

        <Divider sx={{ my: 7, borderColor: "rgba(255,255,255,0.08)" }} />

        <Typography
          variant="caption"
          sx={{
            display: "block",
            textAlign: "center",
            color: "#64748b",
            fontSize: "0.85rem",
          }}
        >
          © {currentYear} GetMyCollege. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;