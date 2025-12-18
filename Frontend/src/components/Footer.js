import { Box, Container, Typography, Link, Stack } from "@mui/material";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        py: 6,
        px: 2,
        mt: 'auto',
        backgroundColor: "#111827", 
        color: "#ffffff",
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={3}
        >
 
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: 1 }}>
              GETMYCOLLEGE
            </Typography>
            <Typography variant="body2" sx={{ color: "gray", mt: 1 }}>
              Your gateway to the best pre-university education.
            </Typography>
          </Box>

          <Stack direction="row" spacing={4}>
            <Link href="/" color="inherit" underline="hover" sx={{ fontSize: "0.9rem" }}>
              Home
            </Link>
            <Link href="/colleges" color="inherit" underline="hover" sx={{ fontSize: "0.9rem" }}>
              Colleges
            </Link>
            <Link href="/streams" color="inherit" underline="hover" sx={{ fontSize: "0.9rem" }}>
              Streams
            </Link>
            <Link href="/contact" color="inherit" underline="hover" sx={{ fontSize: "0.9rem" }}>
              Contact
            </Link>
          </Stack>

         
          <Typography variant="body2" sx={{ color: "gray" }}>
            © {currentYear} GetMyCollege. All rights reserved.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;