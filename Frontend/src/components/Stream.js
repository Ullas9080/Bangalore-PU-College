import { Box, Grid, Typography, Container } from "@mui/material";
import { courses } from "../config/data";
import StreamCard from "./Card";

const Stream = () => {
  return (
    <Box sx={{ py: { xs: 8, md: 10 }, backgroundColor: "#f8faff" }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 8, textAlign: "center" }} >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: "#1e293b",
              mb: 2,
              fontSize: { xs: "2rem", md: "2.75rem" },
              position: 'relative',
              display: 'inline-block',
              '&::after': {
                content: '""',
                position: 'absolute',
                bottom: -10,
                left: '25%',
                width: '50%',
                height: '4px',
                backgroundColor: '#4f46e5',
                borderRadius: '2px'
              }
            }}
          >
            Popular Pre-University Streams
          </Typography>
          <Typography
            variant="body1"
            sx={{ 
              color: "text.secondary", 
              maxWidth: "700px", 
              mx: "auto", 
              mt: 3,
              fontSize: "1.1rem" 
            }}
          >
            Our innovative streams inspire students to solve pressing local and
            global issues.
          </Typography>
        </Box>

      
        <Grid
          container
          spacing={4}
        
          alignItems="stretch" 
          justifyContent="center"
        >
          {courses.map((item) => (
            <Grid 
            
              key={item.id} 
                  size={{ xs: 12, sm: 6, md: 4 }}
              sx={{ display: 'flex' }}
            >
              <StreamCard 
                title={item.title} 
                image={item.image} 
                bullets={item.bullets} 
                
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Stream;