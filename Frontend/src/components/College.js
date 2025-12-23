import { CollegeCd } from "./Card";
import { Box, Typography, Container, Button, Grid } from "@mui/material";
import { collegesArray } from "../config/data";
import { useState } from "react";
import ComboBox from "./ComboBox";
import Bangalore from "../assets/mahadev-ittina-vJ94Yh36524-unsplash.jpg";

const College = () => {
  const [endIndex, setEndIndex] = useState(8);

  const exploreFunction = () => {
    setEndIndex((prev) => Math.min(prev + 4, collegesArray.length));
  };

  return (
    <Box id="colleges" sx={{ backgroundColor: "#ffffff" }}>
      <Container >

        <Box sx={{ mb: { xs: 8, md: 12 }, textAlign: "center" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              justifyContent: "center",
              gap: { xs: 6, md: 10 },
              position: "relative",
            }}
          >

            <Box
              sx={{
      
               
    
              }}
            >
   

              {/* Content */}
              <Box sx={{ position: "relative", zIndex: 2, }}>
             
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 3, mb: 4 }}>
                

                  <Box sx={{ textAlign: "center" }}>
                    <Typography
                      variant="h1"
                      sx={{
                        fontWeight: 900,
                        fontSize: { xs: "4.5rem", md: "6rem" },
                        color: "#7c3aed",
                        lineHeight: 1,
                        textShadow: "0 4px 20px rgba(124,58,237,0.3)",
                      }}
                    >
                      12
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: { xs: "1.2rem", md: "1.5rem" },
                        color: "#9333ea",
                        letterSpacing: "3px",
                        mt: -1,
                      }}
                    >
                      TOP COLLEGES
                    </Typography>
                  </Box>            
                </Box>

                {/* Main Title */}
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 900,
                    color: "#0f172a",
                    fontSize: { xs: "2.6rem", md: "3.4rem" },
                    letterSpacing: "-0.02em",
                    lineHeight: 1.2,
                    mb: 4,
                  }}
                >
                  Top Partner{" "}
                  <Box component="span" sx={{ color: "#7c3aed" }}>
                    Colleges
                  </Box>
                </Typography>
     <Typography
                    variant="body1"
                    sx={{
                      color: "gray",
                      textAlign: "center",
                      fontSize: { xs: "1.15rem", md: "1.35rem" },
                      lineHeight: 1.9,
                      fontWeight: 500,
                      maxWidth: 620,
                    }}
                  >
                    Discover Bengaluru's most trusted and prestigious pre-university colleges, renowned for academic excellence, modern infrastructure, experienced faculty, and outstanding student outcomes.
                  </Typography>

              </Box>
            </Box>

   
            <Box
              sx={{
                flex: { md: 1 },
                maxWidth: { xs: 600, md: 700 },
                position: "relative",
                alignSelf: "stretch",
              }}
            >
              {/* Glow Background */}
              <Box
                sx={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  bgcolor: "#ddd6fe",
                  borderRadius: 6,
                  top: { xs: 10, md: 20 },
                  left: { xs: 20, md: 30 },
                  opacity: 0.6,
                  zIndex: 0,
                }}
              />
              {/* Image Card */}
              <Box
                sx={{
                  width: "100%",
                  minHeight: { xs: 400, md: 500 },
                  borderRadius: 6,
                  backgroundImage: `url(${Bangalore})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  position: "relative",
                  zIndex: 1,
                  boxShadow: "0 30px 60px rgba(124, 58, 237, 0.3)",
                  transition: "all 0.6s ease",
                  "&:hover": {
                    transform: "translateY(-12px)",
                    boxShadow: "0 40px 80px rgba(124, 58, 237, 0.4)",
                  },
                  overflow: "hidden",
                }}
              >
              
              </Box>
            </Box>
          </Box>

     
          <Box sx={{ maxWidth: 620, mx: "auto", mt: { xs: 6, md: 8 } }}>
            <ComboBox />
          </Box>
        </Box>

        <Grid container spacing={{ xs: 3, md: 4 }} justifyContent="center" alignItems="stretch">
          {collegesArray.slice(0, endIndex).map((college, index) => (
            <Grid
              key={college.id}
              size={{ xs: 12, sm: 6, md: 3 }}
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 100}
            >
              <CollegeCd
                title={college.title}
                image={college.image}
                bullets={college.bullets}
                link={college.link}
              />
            </Grid>
          ))}
        </Grid>

        {/* Load More Button */}
        {endIndex < collegesArray.length && (
          <Box sx={{ textAlign: "center", mt: 8 }}>
            <Button
              variant="contained"
              size="large"
              onClick={exploreFunction}
              sx={{
                px: 7,
                py: 1.8,
                borderRadius: 3,
                fontWeight: 700,
                fontSize: "1.1rem",
                textTransform: "none",
                background: "linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)",
                boxShadow: "0 8px 25px rgba(124, 58, 237, 0.3)",
                "&:hover": {
                  background: "linear-gradient(135deg, #6d28d9 0%, #4c1d95 100%)",
                  transform: "translateY(-3px)",
                  boxShadow: "0 12px 30px rgba(124, 58, 237, 0.4)",
                },
              }}
            >
              Explore More Colleges
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default College;