import { CollegeCd } from "./Card";
import { Box, Grid, Typography, Container, Button } from "@mui/material";
import { collegesArray } from "../config/data";
import { useState } from "react";
import ComboBox from "./ComboBox";
const College = () => {
  const [endIndex, setEndIndex] = useState(8);

  const exploreFunction = () => {
    setEndIndex(prev =>
      Math.min(prev + 4, collegesArray.length)
    );
  };

  return (
    <Box
      sx={{
        background: "linear-gradient(180deg, #ffffff 0%, #f8faff 100%)",
        py: { xs: 4, md: 6 },
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: 8, textAlign: "center" }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: "#1e293b",
              mb: 2,
              fontSize: { xs: "2rem", md: "2.75rem" },
              position: "relative",
              display: "inline-block",
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: -10,
                left: "25%",
                width: "50%",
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
              maxWidth: 600,
              mx: "auto",
              mt: 3,
              fontSize: "1.1rem",
            }}
          >
            Explore the most prestigious pre-university institutions dedicated
            to academic excellence and holistic student development.
          </Typography>
          <ComboBox/>
        </Box>



        <Grid container spacing={4} alignItems="center" justifyContent="center">
          {collegesArray.slice(0, endIndex).map(college => (
            <Grid key={college.id} size={{ xs: 12, sm: 6, md: 3 }}>
              <CollegeCd
                title={college.title}
                image={college.image}
                bullets={college.bullets}
                link={college.link}
              />
            </Grid>
          ))}
        </Grid>

        {endIndex < collegesArray.length && (
          <Box textAlign="center" mt={5}>
            <Button
              variant="contained"
              size="large"
              onClick={exploreFunction}
              sx={{ px: 4, py: 1.2, borderRadius: 2 }}
            >
              Explore More
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default College;
