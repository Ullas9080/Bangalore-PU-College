import { CollegeCd } from "./Card";
import { Box, Typography, Container, Button,Grid } from "@mui/material";
import { collegesArray } from "../config/data";
import { useState } from "react";
import ComboBox from "./ComboBox";


const College = () => {
  const [endIndex, setEndIndex] = useState(8);

  const exploreFunction = () => {
    setEndIndex((prev) => Math.min(prev + 4, collegesArray.length));
  };

  return (
    <Box
      id="about"
      sx={{
        py: { xs: 3, md: 6 },
        backgroundColor: "#ffffff",
      }}
    >
      <Container maxWidth="lg">
        {/* HEADER SECTION */}
        <Box sx={{ mb: { xs: 6, md: 8 }, textAlign: "center" }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: "#1e293b",
              mb: 3,
              fontSize: { xs: "2.25rem", md: "3rem" },
              position: "relative",
              display: "inline-block",
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: -10,
                left: "50%",
                transform: "translateX(-50%)",
                width: "80px",
                height: "4px",
                backgroundColor: "#4f46e5",
                borderRadius: "2px",
              },
            }}
          >
            Top Partner Colleges
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "text.secondary",
              maxWidth: 650,
              mx: "auto",
              mb: 5,
              fontSize: { xs: "1rem", md: "1.15rem" },
              lineHeight: 1.8,
            }}
          >
            Explore the most prestigious pre-university institutions dedicated
            to academic excellence and holistic student development.
          </Typography>
          
        
          <Box sx={{ maxWidth: 500, mx: "auto", mb: 2 }}>
             <ComboBox />
          </Box>
        </Box>

  
        <Grid 
          container 
          spacing={{ xs: 3, md: 4 }} 
          justifyContent="center"
          alignItems="stretch"
        >
          {collegesArray.slice(0, endIndex).map((college, index) => (
            <Grid 
              key={college.id} 
              size={{ xs: 12, sm: 6, md: 3 }}
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 100} 
            >
              <Box sx={{ height: "100%", display: "flex" }}>
                <CollegeCd
                  title={college.title}
                  image={college.image}
                  bullets={college.bullets}
                  link={college.link}   />
              </Box>
            </Grid>
          ))}
        </Grid>


        {endIndex < collegesArray.length && (
          <Box textAlign="center" mt={8}>
            <Button
              variant="outlined"
              size="large"
              onClick={exploreFunction}
              sx={{ 
                px: 6, 
                py: 1.5, 
                borderRadius: 3, 
                fontWeight: 700,
                borderWidth: 2,
                "&:hover": {
                    borderWidth: 2,
                    bgcolor: "rgba(79, 70, 229, 0.04)"
                }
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