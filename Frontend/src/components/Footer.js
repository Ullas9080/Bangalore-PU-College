import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Link,
  Stack,
  TextField,
  Button,
} from "@mui/material";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const [student, setStudent] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Student Data:", student);
  };

  return (
    <Box
      component="footer"
      sx={{
        py: 6,
        px: 2,
        mt: "auto",
        background: "linear-gradient(135deg, #020617, #0f172a)",
        color: "#ffffff",
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems="flex-start"
          spacing={4}
        >
          {/* Brand */}
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              GETMYCOLLEGE
            </Typography>
            <Typography variant="body2" sx={{ color: "gray", mt: 1 }}>
              Your gateway to the best pre-university education.
            </Typography>
          </Box>

          
          <Stack direction="column" spacing={1}>
            <Link href="/" color="inherit" underline="hover">
              Home
            </Link>
            <Link href="/colleges" color="inherit" underline="hover">
              Colleges
            </Link>
            <Link href="/streams" color="inherit" underline="hover">
              Streams
            </Link>
            <Link href="/contact" color="inherit" underline="hover">
              Contact
            </Link>
          </Stack>

          {/* Student Form */}
          <Box component="form" onSubmit={handleSubmit} sx={{ minWidth: 260 }}>
            <Typography variant="subtitle1" sx={{ mb: 1 }}>
              Get Updates
            </Typography>

            <Stack spacing={1.5}>
              <TextField
                size="small"
                label="Student Name"
                name="name"
                value={student.name}
                onChange={handleChange}
                required
                sx={{
                  input: { color: "#fff" },
                  label: { color: "#9ca3af" },
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "#374151" },
                    "&:hover fieldset": { borderColor: "#60a5fa" },
                    "&.Mui-focused fieldset": { borderColor: "#3b82f6" },
                  },
                }}
              />

              <TextField
                size="small"
                label="Phone Number"
                name="phone"
                value={student.phone}
                onChange={handleChange}
                
                required
                sx={{
                  input: { color: "#fff" },
                  label: { color: "#9ca3af" },
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "#374151" },
                    "&:hover fieldset": { borderColor: "#60a5fa" },
                    "&.Mui-focused fieldset": { borderColor: "#3b82f6" },
                  },
                }}
              />

              <TextField
                size="small"
                label="Email"
                name="email"
                value={student.email}
                onChange={handleChange}
                required
                sx={{
                  input: { color: "#fff" },
                  label: { color: "#9ca3af" },
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "#374151" },
                    "&:hover fieldset": { borderColor: "#60a5fa" },
                    "&.Mui-focused fieldset": { borderColor: "#3b82f6" },
                  },
                }}
              />

              <Button
                type="submit"
                variant="contained"
                size="small"
                sx={{ mt: 1 }}
              >
                Submit
              </Button>
            </Stack>
          </Box>
        </Stack>

        <Typography
          variant="body2"
          sx={{ color: "gray", textAlign: "center", mt: 4 }}
        >
          © {currentYear} GetMyCollege. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
