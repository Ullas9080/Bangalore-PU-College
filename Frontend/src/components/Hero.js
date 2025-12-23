import { Box, Typography, Button, Card, CardContent } from "@mui/material";
import { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";
import chirst from "../assets/christ-university-bang-lg.jpg";
import BangaloreImg1 from "../assets/bangalore.jpg";
import BangaloreImg2 from "../assets/bangalore2.jpg";
import BangaloreImg3 from "../assets/bangalore3.png";

export default function Hero() {
  const [bgImages,setBgImage] = useState([BangaloreImg1,BangaloreImg2,BangaloreImg3]);
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % bgImages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [setBgIndex,bgImages,setBgImage]);

  return (
    <Box
      sx={{
        backgroundImage: `url(${bgImages[bgIndex]})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment:"fixed",
        position: "relative",
        color: "#fff",
        py: { xs: 12, md: 16 },
        px: { xs: 2, md: 4 },
        transition: "background-image 1s ease-in-out",
      }}
    >
      {/* Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(90deg, rgba(17,24,39,0.9) 0%, rgba(17,24,39,0.6) 60%, rgba(17,24,39,0.4) 100%)",
          zIndex: 1,
          py:{xs:6}
        }}
      />

      {/* Content */}
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.1fr 0.9fr" },
          alignItems: "center",
          gap: { xs: 5, md: 8 },
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Left */}
        <Box>
          <Typography
            sx={{
              fontWeight: 800,
              mb: 1,
              fontSize: { xs: 30, md: 46 },
              lineHeight: 1.15,
                 
            }}
          >
            Discover Bengaluru’s Top PU Colleges
          </Typography>

          <Typography
            sx={{
              fontWeight: 600,
              mb: 2.5,
              fontSize: { xs: 20, md: 30 },
              color: "#c7d2fe",
              minHeight: 44,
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
            />
          </Typography>

          <Typography
            sx={{
              fontSize: 17,
              color: "#e5e7eb",
              mb: 4,
              maxWidth: 520,
              lineHeight: 1.7,
            }}
          >
            Explore verified PU colleges in Bengaluru with rankings, courses,
            campus insights, and admission guidance — all in one place.
          </Typography>

          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              variant="contained"
              href="#introduction"
              sx={{
                px: 3.5,
                py: 1.2,
                borderRadius: 3,
                fontWeight: 600,
                textTransform: "none",
                bgcolor: "#6366f1",
                "&:hover": { bgcolor: "#4f46e5" },
              }}
            >
              Explore Colleges
            </Button>
           
          </Box>
        </Box>

        {/* Right */}
    <Card
  sx={{
    borderRadius: 4,
    minHeight: 340,
    display: "flex",
    alignItems: "flex-end",
    backgroundImage: `url(${chirst})`,
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    backgroundPosition: "center",
    boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
    overflow: "hidden",
  }}
>
  <CardContent
    sx={{
      width: "100%",
       color:"rgba(255,255,255,0.7)",
      background: "linear-gradient(to top, rgba(0,0,0,0.85) 25%, rgba(0,0,0,0))",

    }}
  >
    <Typography 
      variant="h5" 
      fontWeight={700} 
      sx={{ 
              color: "#FFF",
        mb: 0.5 

      }}
    >
      Christ University
    </Typography>
    
    <Typography 
      variant="body2" 
      color="rgba(255,255,255,0.85)"
      sx={{ mb: 2 }}
    >
      Bengaluru, Karnataka
    </Typography>

    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
      }}
    >
      <Box>
        <Typography 
          variant="h3" 
          fontWeight={800} 
          lineHeight={1}
          sx={{ 
           
          }}
        >
          #1
        </Typography>
        <Typography 
          variant="caption" 
          fontWeight={600} 
          color="rgba(255,255,255,0.8)"
        >
          Top PU College in Bengaluru
        </Typography>
      </Box>

      <Typography 
        variant="body2" 
       
        sx={{ fontStyle: "italic" }}
      >
        {new Date().getFullYear()} Rankings
      </Typography>
    </Box>
  </CardContent>
</Card>
      </Box>
    </Box>
  );
}
