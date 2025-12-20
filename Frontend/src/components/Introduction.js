import { Box, Container, Typography, Button, Stack } from "@mui/material";
import bangalore from "../assets/bangalore3.png";
import AOS from "aos";
import "aos/dist/aos.css";


if (typeof window !== "undefined") {
  AOS.init({ duration: 800, once: true });
}

const Introduction = () => {
  return (
    <Box
      component="section"
      sx={{
        color: "#1f2937",
        py: { xs: 2, md: 4 },
        backgroundColor: "#ffffff",
        overflow: "hidden",
      }}
    >
      <Container >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            gap: { xs: 6, md: 8 },
          }}
        >
       
          <Box
            data-aos="fade-right"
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
                letterSpacing: 1.5,
                mb: 1,
                display: "block",
              }}
            >
              Welcome to the Silicon Valley of India
            </Typography>
            
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2.2rem", md: "3rem" },
                lineHeight: 1.2,
                mb: 3,
                color: "#0f172a",
              }}
            >
              Excellence in <Box component="span" sx={{ color: "#7c3aed" }}>Pre-University</Box> Education
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1rem", md: "1.1rem" },
                color: "#4b5563",
                lineHeight: 1.8,
                mb: 4,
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
              spacing={2} 
              justifyContent={{ xs: "center", md: "flex-start" }}
            >
              <Button 
                variant="contained" 
                sx={{ 
                  bgcolor: "#0f172a", 
                  px: 4, py: 1.5, 
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 600,
                  "&:hover": { bgcolor: "#1e293b" }
                }}
              >
                Learn More
              </Button>
            </Stack>
          </Box>

          {/* IMAGE BOX */}
          <Box
            data-aos="fade-left"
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
                width: "100%",
                height: "100%",
                bgcolor: "#f3e8ff",
                borderRadius: 4,
                top: 20,
                left: { md: 20, xs: 0 },
                zIndex: 0,
              }}
            />
            
            <Box
              sx={{
                width: "100%",
                maxWidth: 520,
                minHeight: { xs: 300, sm: 400 },
                borderRadius: 4,
                backgroundImage: `url(${bangalore})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundPosition: "center",
             
                boxShadow: "0 25px 50px rgba(0,0,0,0.18)",
                transition: "all 0.5s ease",
                position: "relative",
                zIndex: 1,
                "&:hover": {
                  transform: "translateY(-10px)",
                },
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Introduction;