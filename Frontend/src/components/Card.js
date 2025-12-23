import { Box, Typography,Paper,Button } from "@mui/material";

const StreamCard = ({ title, image, bullets }) => {
  return (
      <Box
              data-aos="zoom-in"
                sx={{
                  height: "100%",
                  width: "100%",
                  maxWidth:"300px",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.3s ease-in-out",
                  "&:hover": { transform: "translateY(-8px)" },
                }}
              >
                {/* Image Section */}
                <Box
                  sx={{
                    width: "100%",
                    height: 240,
                    borderRadius: 4,
                    overflow: "hidden",
                    mb: 3,
                    boxShadow: "0 10px 30px -10px rgba(0,0,0,0.2)",
                  }}
                >
                  <Box
                    component="img"
                    src={image}
                    alt={title}
                    sx={{
                      
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </Box>

                {/* Content Section */}
                <Box sx={{ px: 1, }}>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 800, mb: 2, color: "#111827" }}
                  >
                    {title}
                  </Typography>

                  <Box
                    component="ul"
                    sx={{
                      pl: 2,
                      m: 0,
                      listStyleType: "none",
                    }}
                  >
                    {bullets.map((bullet, idx) => (
                      <Box
                        key={idx}
                        component="li"
                        sx={{
                          mb: 2,
                          position: "relative",
                          "&::before": {
                            content: '""',
                            position: "absolute",
                            left: -16,
                            top: 10,
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            backgroundColor: "#4f46e5",
                          },
                        }}
                      >
                        <Typography
                          variant="body2"
                          sx={{ color: "text.secondary", lineHeight: 1.6 }}
                        >
                          {bullet}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Box>
  );
};

export default StreamCard;



export const CollegeCd = ({ title, image, bullets, link }) => {
  return (
    <Paper
      elevation={0}
      data-aos="fade-up"
      sx={{
        p: { xs: 2.5, md: 3 },
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 3,
        border: "1px solid",
        borderColor: "grey.200",
        transition: "all 0.3s ease",
        "&:hover": {
          borderColor: "primary.main",
          boxShadow: "0 12px 30px -10px rgba(124, 58, 237, 0.15)",
          transform: "translateY(-6px)",
        },
      }}
    >
      {/* Image Section */}
      <Box
        sx={{
          width: "100%",
          height: { xs: 160, md: 180 },
          borderRadius: 3,
          overflow: "hidden",
          mb: 2,
          bgcolor: "grey.100",
          flexShrink: 0,
        }}
      >
        <Box
          component="img"
          src={image}
          alt={title}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.4s ease",
            "&:hover": { transform: "scale(1.05)" },
          }}
        />
      </Box>

      {/* Title */}
      <Typography
        variant="h6"
        sx={{
          fontWeight: 800,
          color: "#0f172a",
          mb: 1.5,
          lineHeight: 1.3,
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          fontSize: { xs: "1.1rem", md: "1.2rem" },
        }}
      >
        {title}
      </Typography>

      {/* Bullets */}
      <Box component="ul" sx={{ p: 0, m: 0, listStyle: "none", flexGrow: 1 }}>
        {bullets.map((bullet, idx) => (
          <Box
            key={idx}
            component="li"
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: 1.2,
              mb: 1,
            }}
          >
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                bgcolor: "primary.light",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                mt: 0.3,
              }}
            >
              <Typography
                sx={{
                  fontSize: "10px",
                  color: "primary.main",
                  fontWeight: "bold",
                }}
              >
                ✓
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: "#4b5563",
                fontWeight: 500,
                fontSize: { xs: "0.85rem", md: "0.9rem" },
                lineHeight: 1.4,
              }}
            >
              {bullet}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Button */}
      <Button
        fullWidth
        variant="contained"
        href={link}
        target="_blank"
        rel="noopener"
        sx={{
          mt: 2.5,
          py: 1.2,
          borderRadius: 2.5,
          fontWeight: 700,
          fontSize: "0.95rem",
          textTransform: "none",
         
        }}
      >
        View Details
      </Button>
    </Paper>
  );
};