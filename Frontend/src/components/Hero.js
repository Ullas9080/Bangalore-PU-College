import { Box, Typography, Button, Card, CardContent } from "@mui/material";
import chirst from "../assets/christ-university-bang-lg.jpg";
import BangaloreImg from "../assets/bangalore.jpg";
import { TypeAnimation } from 'react-type-animation';

export default function Hero() {

  const foregroundZIndex = 2;

  return (
    <Box
    // data-aos="fade-down" data-aos-delay="200"
      sx={{
        backgroundImage: `url(${BangaloreImg})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        color: "#fff",
        py: { xs: 6, md: 8 },
        px: { xs: 2, md: 4 },
        overflow: "hidden", 
      }}
    >
    
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "rgba(17,24,39,0.75)", 
          zIndex: 1, 
        }}
      />

      {/* MAIN CONTENT CONTAINER */}
      <Box
        sx={{
          maxWidth: "1200px",
          mx: "auto",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          gap: { xs: 4, md: 6 },
          position: "relative", 
          zIndex: foregroundZIndex,
        }}
      >
      
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              mb: 1,
              fontSize: { xs: "32px", md: "44px" },
            }}
          >
            Discover Bengaluru Top PU Colleges
          </Typography>

        <Typography
  variant="h4"
  sx={{
    fontWeight: 600,
    mb: 2,
    fontSize: { xs: "22px", md: "32px" },
    color: "#e0e7ff",
    minHeight: "40px",
  }}
>
  <TypeAnimation
    sequence={[
      "For Your Bright Future",
      2000,
      "Find the Best PU Colleges",
      2000,
      "Plan Your Academic Success",
      2000,
    ]}
    speed={50}
    repeat={Infinity}
    cursor
  />
</Typography>

          <Typography
            sx={{
              fontSize: "18px",
              color: "#e0e7ff",
              mb: 4,
              lineHeight: 1.7,
            }}
          >
            Explore the best educational institutions in Bengaluru with
            comprehensive rankings, courses, and admission guidance to help you
            make informed decisions.
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="outlined"
              sx={{
                borderColor: "#ffffff",
                color: "#ffffff",
                px: 3,
                borderRadius: "12px",
                fontWeight: 600,
                textTransform: "none",
                "&:hover": {
                  borderColor: "#e0e7ff",
                  bgcolor: "rgba(255,255,255,0.1)",
                },
              }}
            >
              Explore
            </Button>
          </Box>
        </Box>

   
        <Box
          sx={{
            flex: 1,
            width: "100%",
            maxWidth: { xs: "100%", sm: 400, md: "auto" }, 
            flexDirection:{sm:"column-reverse",md:"row"},
          }}
        >
          <Card
            sx={{
              borderRadius: "20px",
              minHeight: 300,
              display: "flex",
              alignItems: "flex-end",
              backgroundImage: `url(${chirst})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              backgroundPosition: "center",
              boxShadow: 8, 
            }}
          >
            <CardContent
              sx={{
                width: "100%",
                color: "white",
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.85) 20%, rgba(0,0,0,0.0))",
              }}
            >
              <Typography variant="h6" fontWeight={700}>
                Christ University
              </Typography>
              <Typography color="rgba(255,255,255,0.7)">
                Bangalore, Karnataka
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mt: 2,
                }}
              >
                <Typography fontWeight={600} color="white" fontSize="1.2rem">
                  #1
                </Typography>
                <Typography color="rgba(255,255,255,0.7)">
                  {new Date().getFullYear()} Ranking
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}