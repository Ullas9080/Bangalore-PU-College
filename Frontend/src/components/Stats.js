import { Box, Container, Typography, Grid } from "@mui/material";
import CountUp from "react-countup";

const Stats = () => {
  const stats = [
    { value: 1000, suffix: "+", label: "PU Colleges Listed " },
    { value: 50000, suffix: "+", label: "Student Reviews " },
    { value: 25, suffix: "M+", label: "Monthly Visitors " },
    { value: 98, suffix: "%", label: "Success Rate " },
  ];

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 2, md: 4 }, 
        background: "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
      }}
    >
      <Container maxWidth="lg">
    
        <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 900,
              color: "#0f172a",
              fontSize: { xs: "1.8rem", md: "2.4rem" }, 
              letterSpacing: "-0.01em",
              mb: 1.5,
            }}
          >
            Our Impact in <Box component="span" sx={{ color: "#7c3aed" }}>Numbers</Box>
          </Typography>
          <Box
            sx={{
              width: { xs: 60, md: 80 },
              height: 5,
              bgcolor: "#9333ea",
              mx: "auto",
              borderRadius: 3,
              mb: 3,
            }}
          />
          <Typography
            sx={{
              color: "#64748b",
              maxWidth: 600,
              mx: "auto",
              fontSize: { xs: "0.95rem", md: "1.05rem" },
              lineHeight: 1.6,
            }}
          >
            Trusted by students and parents for reliable PU college information in Bengaluru.
          </Typography>
        </Box>

   
        <Grid container spacing={{ xs: 3, md: 4 }}>
          {stats.map((item, index) => (
            <Grid
              key={index}
              size={{ xs: 12, sm: 6, md: 3 }}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <Box
                sx={{
                  textAlign: "center",
                  p: { xs: 3, md: 4 }, 
                  height: "100%",
                  borderRadius: 4,
                  backgroundColor: "#ffffff",
                  border: "1px solid",
                  borderColor: "grey.200",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    borderColor: "primary.light",
                    boxShadow: "0 12px 20px rgba(124, 58, 237, 0.12)",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 900,
                    fontSize: { xs: "2.2rem", md: "2.6rem" }, 
                    color: "primary.main",
                    lineHeight: 1,
                    mb: 1,
                  }}
                >
                  <CountUp
                    end={item.value}
                    suffix={item.suffix}
                    duration={2.5}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 600,
                    color: "#334155",
                    fontSize: { xs: "0.9rem", md: "0.95rem" },
                    letterSpacing: "0.3px",
                  }}
                >
                  {item.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Stats;