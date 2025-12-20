import { Box, Grid, Typography, Container } from "@mui/material";
import { courses } from "../config/data";
import StreamCard from "./Card";

const Stream = () => {
  return (
    <Box
      id="pu"
      sx={{
        py: { xs: 3, md: 6 },
        background: "linear-gradient(180deg, #f8faff 0%, #ffffff 100%)",
        overflow: "hidden",
        display:"flex",
        alignItems:"center",
        justifyContent:"center"
      }}
    >
      <Container >
        {/* SECTION HEADER */}
        <Box
          sx={{ 
            mb: { xs: 6, md: 8 }, 
            textAlign: "center" 
          }}
          data-aos="fade-down"
        >
          <Typography
            variant="overline"
            sx={{
              color: "#4f46e5",
              fontWeight: 700,
              letterSpacing: 2,
              mb: 1,
              display: "block",
            }}
          >
            Choose Your Path
          </Typography>

          <Typography
            variant="h2"
            sx={{
              position: "relative",
              fontWeight: 800,
              color: "#0f172a",
              mb: 2,
              fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
              display: "inline-block",
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: -10,
                left: "50%",
                transform: "translateX(-50%)",
                width: "60px",
                height: "4px",
                background: "#4f46e5",
                borderRadius: "2px",
              },
            }}
          >
            Popular PU Streams
          </Typography>

          <Typography
            sx={{
              color: "#64748b",
              maxWidth: 600,
              mx: "auto",
              fontSize: { xs: "1rem", md: "1.1rem" },
              lineHeight: 1.6,
              mt: 3,
            }}
          >
            Explore academic streams designed to build strong foundations and
            guide students toward successful global careers.
          </Typography>
        </Box>

        {/* CARDS GRID */}
        <Grid 
          container 
          spacing={{ xs: 4, md: 4 }} 
          justifyContent="center" 
          alignItems="stretch" 
        >
          {courses.map((item, index) => (
            <Grid
              key={item.id || index}
            
              size={{ xs: 12, sm: 8, md: 4 }} 
              sx={{ 
                display: "flex", 
                justifyContent: "center",
              }}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <Box 
                sx={{ 
                  width: "100%", 
                  maxWidth: { xs: 400, md: "100%" },
                  display: "flex" 
                }}
              >
                <StreamCard
                  title={item.title}
                  image={item.image}
                  bullets={item.bullets}
                />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Stream;