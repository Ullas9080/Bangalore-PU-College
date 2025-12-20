import { Box, Container, Typography,Grid } from "@mui/material";
import CountUp from "react-countup";

const Stats = () => {
  const stats = [
    { value: 1000, suffix: "+", label: "PU Colleges Listed 🎓" },
    { value: 50000, suffix: "+", label: "Student Reviews 📝" },
    { value: 25, suffix: "M+", label: "Monthly Visitors 🌍" },
    { value: 98, suffix: "%", label: "Success Rate 🚀" },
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
        {/* HEADER */}
        <Box sx={{ textAlign: "center", mb: { xs: 2, md: 4 } }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 900,
              color: "#0f172a",
              fontSize: { xs: "2rem", md: "2.8rem" },
              letterSpacing: "-0.02em",
              mb: 2,
            }}
          >
            Our Impact in <Box component="span" sx={{ color: "#4f46e5" }}>Numbers</Box>
          </Typography>
          <Box 
            sx={{ 
              width: 60, 
              height: 4, 
              bgcolor: "#9333ea", 
              mx: "auto", 
              borderRadius: 2,
              mb: 3
            }} 
          />
          <Typography
            sx={{
              color: "#64748b",
              maxWidth: 600,
              mx: "auto",
              fontSize: { xs: "1rem", md: "1.1rem" },
            }}
          >
            Trusted by the student community for the most accurate and 
            verified Pre-University college data in Bengaluru.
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
                  p: { xs: 4, md: 5 },
                  height: "100%",
                  borderRadius: 5,
                  backgroundColor: "#ffffff",
                  border: "1px solid",
                  borderColor: "grey.200",
                  boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    borderColor: "primary.light",
                    boxShadow: "0 20px 25px -5px rgba(79, 70, 229, 0.1), 0 10px 10px -5px rgba(79, 70, 229, 0.04)",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: "2.5rem", md: "3rem" },
                    color: "primary.main",
                    display: "block",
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
                    fontWeight: 700,
                    color: "slate.main",
                    fontSize: { xs: "0.9rem", md: "1rem" },
                    textTransform: "uppercase",
                    letterSpacing: 1,
                    opacity: 0.8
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