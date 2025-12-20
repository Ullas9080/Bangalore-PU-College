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
        p: 3,
        height: "100%",
        width: "100%",  
        display: "flex",
        flexDirection: "column",
        borderRadius: 4,
        border: "1px solid #e5e7eb",
        transition: "all 0.3s ease",
        "&:hover": {
          borderColor: "#4f46e5",
          boxShadow: "0 12px 24px -10px rgba(79, 70, 229, 0.15)",
          transform: "translateY(-5px)",
        },
      }}
    >
      {/* Image Section */}
      <Box
        sx={{
          width: "100%",
          height: "200px",
          borderRadius:4,
          overflow: "hidden",
          mb: 2,
          backgroundColor: "#f3f4f6",
          flexShrink: 0,
        }}
      >
        <Box
          component="img"
          src={image}
          alt={title}
          sx={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </Box>

      <Typography
        variant="h6"
        sx={{
          fontWeight: 700,
          mb: 1.5,
          color: "#111827",
          minHeight: "3.2rem",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          lineHeight: 1.2,
        }}
      >
        {title}
      </Typography>

      <Box component="ul" sx={{ p: 0, m: 0, listStyle: "none", flexGrow: 1 }}>
        {bullets.map((bullet, idx) => (
          <Box
            key={idx}
            component="li"
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: 1.5,
              mb: 1,
            }}
          >
            <Box
              sx={{
                width: 18,
                height: 18,
                borderRadius: "4px",
                backgroundColor: "#eef2ff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                mt: 0.2,
              }}
            >
              <Typography sx={{ fontSize: "10px", color: "#4f46e5", fontWeight: "bold" }}>
                ✓
              </Typography>
            </Box>
            <Typography
              variant="caption"
              sx={{
                color: "#4b5563",
                fontWeight: 500,
                display: "-webkit-box",
                WebkitLineClamp: 1,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {bullet}
            </Typography>
          </Box>
        ))}
      </Box>

      <Button
        fullWidth
        variant="contained"
        href={link}
        target="_blank"
        sx={{
          mt: 2,
          backgroundColor: "#7c3aed",
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 2,
          "&:hover": { backgroundColor: "#6d28d9" },
        }}
      >
        View Details
      </Button>
    </Paper>
  );
};