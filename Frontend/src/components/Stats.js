import { Box, Container, Stack, Typography } from "@mui/material";
import CountUp from "react-countup";

const STATS_DATA = [
  { value: 1000, suffix: "+", label: "Colleges Listed" },
  { value: 50, suffix: "K+", label: "Student Reviews" },
  { value: 25, suffix: "M+", label: "Monthly Visitors" },
];

export default function Stats() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor: "#f3f4f6",
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 4, md: 8 }}
          justifyContent="center"
          alignItems="center"
        >
          {STATS_DATA.map((item, index) => (
            <Box
              key={index}
              sx={{
                textAlign: "center",
                flex: 1,
                p: 3,
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)",
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "2rem", md: "2.5rem" },
                  fontWeight: 800,
                  color: "#4f46e5",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 0.5,
                  letterSpacing: -1,
                  lineHeight: 1.2,
                }}
              >
                <CountUp
                  start={0}
                  end={item.value}
                  duration={2.5}
                  separator=","
                  enableScrollSpy
                  scrollSpyOnce
                >
                  {({ countUpRef }) => (
                    <span ref={countUpRef} />
                  )}
                </CountUp>
                {item.suffix}
              </Typography>

              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 600,
                  color: "text.secondary",
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  mt: 1,
                }}
              >
                {item.label}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
