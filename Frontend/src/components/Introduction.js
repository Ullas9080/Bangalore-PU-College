import { Box, Container, Typography, Button, Stack } from "@mui/material";
import bangalore from "../assets/bangalore3.png";
import AOS from "aos";
import "aos/dist/aos.css";

if (typeof window !== "undefined") {
  AOS.init({ duration: 1000, once: true });
}

const Introduction = () => {
  return (
    <Box
    id="introduction"
      component="section"
      sx={{
        py: { xs: 2, md: 4 },
      
        overflow: "hidden",
        position: "relative",
      }}
    >

      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "radial-gradient(circle at 10% 90%, rgba(124, 58, 237, 0.2) 0%, transparent 50%)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column-reverse", md: "row" },
            alignItems: "center",
            gap: { xs: 8, md: 10 },
          }}
        >
     
          <Box
            data-aos="fade-right"
            sx={{
              flex: 1,
              width: "100%",
              display: "flex",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                width: { xs: "90%", md: "100%" },
                height: "100%",
                bgcolor: "#ddd6fe",
                borderRadius: 6,
                top: { xs: 30, md: 40 },
                right: { md: 40, xs: 0 },
                zIndex: 0,
              }}
            />

            <Box
              sx={{
                width: "100%",
                maxWidth: 600,
                minHeight: { xs: 350, md: 450 },
                borderRadius: 6,
                backgroundImage: `url(${bangalore})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundPosition: "center",
                boxShadow: "0 30px 60px rgba(124, 58, 237, 0.25)",
                transition: "all 0.6s ease",
                position: "relative",
                zIndex: 1,
                "&:hover": {
                  transform: "translateY(-15px) scale(1.02)",
                },
              }}
            />
          </Box>

    
          <Box
            data-aos="fade-left"
            sx={{
              flex: 1,
              textAlign: { xs: "center", md: "left" },
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: "#7c3aed",
                fontWeight: 700,
                letterSpacing: 2.5,
                fontSize: "0.95rem",
                display: "block",
                mb: 2,
              }}
            >
              Welcome to the Silicon Valley of India
            </Typography>

            <Typography
              variant="h1"
              sx={{
                fontWeight: 900,
                fontSize: { xs: "2.8rem", sm: "3.5rem", md: "4.2rem" },
                lineHeight: 1.1,
                mb: 3,
                color: "#0f172a",
              }}
            >
              Excellence in <Box component="span" sx={{ color: "#7c3aed" }}>Pre-University</Box> Education
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1.1rem", md: "1.25rem" },
                color: "#4b5563", 
                lineHeight: 1.8,
                mb: 5,
                maxWidth: 620,
              }}
            >
              Bengaluru is not just a tech hub; it's a global destination for 
              academic brilliance. Our PU colleges offer a transformative 
              experience, combining rigorous curriculum with innovative 
              learning techniques to prepare students for top-tier competitive 
              exams and beyond.
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={3}
              justifyContent={{ xs: "center", md: "flex-start" }}
            >
              <Button
              href="#stream"
                variant="contained"
                size="large"
                sx={{
           
                  px: 5,
                  py: 1.8,
                  borderRadius: 3,
                  textTransform: "none",
                  fontWeight: 700,
                  fontSize: "1.1rem",
             
                  
                }}
              >
                Learn More
              </Button>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Introduction;