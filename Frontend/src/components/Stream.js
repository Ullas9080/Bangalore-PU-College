import { Box, Grid, Typography, Container } from "@mui/material";
import { streams } from "../config/data";
import StreamCard from "./Card";

const StreamsSection = () => {
  return (
    <Box
    id="stream"
      component="section"
      sx={{
        py: { xs: 2, md: 4 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "60%",
          background:
            "linear-gradient(to bottom, #f8f7ff 0%, transparent 100%)",
          opacity: 0.6,
          pointerEvents: "none",
        }}
      />

      <Container>
        {/* HEADER */}
        <Box
          sx={{
            textAlign: "center",
            mb: { xs: 4, md: 6 },
          }}
          data-aos="fade-up"
        >
          <Typography
            variant="overline"
            sx={{
              color: "#7c3aed",
              fontWeight: 700,
              letterSpacing: 3,
              fontSize: "0.95rem",
              display: "block",
            }}
          >
            Discover Your Future
          </Typography>

          <Typography
            variant="h1"
            sx={{
              mt: 2,
              fontWeight: 900,
              fontSize: { xs: "2.75rem", sm: "3.5rem", md: "4.5rem" },
              color: "#0f172a",
              lineHeight: 1.1,
            }}
          >
            <Box component="span" sx={{ color: "#7c3aed" }}>
              Pre-University
            </Box>{" "}
            Streams
          </Typography>

          <Typography
            variant="h5"
            sx={{
              mt: 3,
              color: "#4b5563",
              maxWidth: 800,
              mx: "auto",
              fontWeight: 400,
              lineHeight: 1.7,
            }}
          >
            Select the perfect stream that aligns with your passion and career
            goals. Build a solid academic foundation for top universities and
            thriving global opportunities.
          </Typography>
        </Box>

        <Grid container spacing={5} justifyContent="center" alignItems="center">
          {streams.map((stream, index) => (
            <Grid
              size={{ xs: 12, sm: 6, md: 4 }}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                 py:{xs:4,md:6},
                  width: "100%",
                  height: "100%",
                  bgcolor: "#ddd6fe",
                  borderRadius:4
              }}
              key={stream.id}
              data-aos="zoom-in-up"
              data-aos-delay={index * 150}
              data-aos-duration="800"
            >
    
              <StreamCard
                title={stream.title}
                subtitle={stream.subtitle}
                bullets={stream.bullets}
                color={stream.color}
                image={stream.image}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default StreamsSection;
