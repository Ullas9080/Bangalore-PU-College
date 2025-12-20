
import {
  Box,
  Container,
  Typography,
  TextField,
  MenuItem,
  Button,
  Grid,
  InputAdornment,
} from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import addmission from "../assets/admission.avif"

const Admission = () => {
  return (
    <Box
      id="admission"
      sx={{
       
        minHeight: { xs: "auto", md: "100vh" },
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        py: { xs: 10, md: 12 }, 
        backgroundImage:`url(${addmission})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: { xs: "scroll", md: "fixed" },
        overflow: "hidden",
      }}
    >
      
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: {
            xs: "linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(0,0,0,0.7))",
            md: "rgba(0,0,0,0.6)",
          },
          zIndex: 1,
        }}
      />

      <Container sx={{ zIndex: 2, position: "relative" }}>
        <Grid 
          container 
          spacing={{ xs: 6, lg: 10 }} 
          alignItems="center"
          justifyContent="center"
        >
         
          <Grid size={{xs:12,md:6}}  data-aos="fade-right">
            <Box 
              sx={{ 
                textAlign: { xs: "center", md: "left" },
                color: "#fff" 
              }}
            >
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: "2.2rem", sm: "2.8rem", md: "3.2rem" },
                  lineHeight: 1.2,
                  mb: 2,
                  textShadow: "0 4px 12px rgba(0,0,0,0.5)",
                }}
              >
                Start Your <Box component="span" sx={{ color: "#a78bfa" }}>Journey</Box> With Us
              </Typography>
              
              <Box 
                sx={{ 
                  width: { xs: "60px", md: "80px" }, 
                  height: "5px", 
                  bgcolor: "#9333ea", 
                  mb: 4, 
                  mx: { xs: "auto", md: 0 },
                  borderRadius: "2px"
                }} 
              />

              <Typography
                sx={{
                  fontSize: { xs: "1rem", md: "1.15rem" },
                  color: "#d1d5db",
                  maxWidth: { xs: "100%", md: "540px" },
                  lineHeight: 1.8,
                }}
              >
                Join Bengaluru's premier educational network. We provide a 
                holistic environment that nurtures academic excellence, 
                personal growth, and future-ready skills.
              </Typography>
            </Box>
          </Grid>

    
          <Grid
           size={{xs:12,sm:10,md:5,lg:4}}
            data-aos="fade-left"
          >
            <Box
              sx={{
                backgroundColor: "#ffffff",
                borderRadius: 4,
                p: { xs: 3, md: 4 },
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                width: "100%", 
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  mb: 3,
                  color: "#1f2937",
                  textAlign: "center",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1.5,
                }}
              >
                <SchoolIcon sx={{ color: "#7c3aed" }} />
                Enquiry Form
              </Typography>

              <Grid container spacing={2.5}>
                <Grid     size={{xs:12}}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    placeholder="John Doe"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon sx={{ color: "#9ca3af" }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                <Grid     size={{xs:12}}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    type="email"
                    placeholder="example@mail.com"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon sx={{ color: "#9ca3af" }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                <Grid     size={{xs:12}}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    placeholder="+91 00000 00000"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PhoneIcon sx={{ color: "#9ca3af" }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                <Grid     size={{xs:12}}>
                  <TextField
                    select
                    fullWidth
                    label="Select Stream"
                    defaultValue=""
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <MenuBookIcon sx={{ color: "#9ca3af" }} />
                        </InputAdornment>
                      ),
                    }}
                  >
                    <MenuItem value="Science">Science (PCMB/PCMC)</MenuItem>
                    <MenuItem value="Commerce">Commerce (CEBA/CSBA)</MenuItem>
                    <MenuItem value="Arts">Arts</MenuItem>
                  </TextField>
                </Grid>

                <Grid     size={{xs:12}}>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    sx={{
                      mt: 1,
                      py: 1.8,
                      borderRadius: 2,
                      fontWeight: 700,
                      fontSize: "1rem",
                      textTransform: "none",
                      background: "linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)",
                      "&:hover": {
                        background: "linear-gradient(135deg, #6d28d9 0%, #4c1d95 100%)",
                        boxShadow: "0 10px 15px -3px rgba(124, 58, 237, 0.4)",
                      },
                    }}
                  >
                    Submit Enquiry
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Admission;