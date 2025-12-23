import { useState } from "react";
import axios from "axios";
import logo from "../assets/MainLogo.png"
import {
  Box,
  Container,
  Typography,
  TextField,
  MenuItem,
  Button,
  InputAdornment,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import MenuBookIcon from "@mui/icons-material/MenuBook";

import admission from "../assets/admission.avif";

const Admission = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    stream: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const validateName = (name) => {
    if (!name.trim()) return "Name is required";
    if (!/^[A-Za-z\s]+$/.test(name)) return "Only letters allowed";
    if (name.length < 3) return "Minimum 3 characters";
    return "";
  };

  const validatePhone = (phone) => {
    if (!phone.trim()) return "Phone number required";
    if (!/^\d{10}$/.test(phone)) return "Enter 10-digit number";
    if (!/^[6-9]/.test(phone)) return "Must start with 6-9";
    return "";
  };

  const validateEmail = (email) => {
    if (!email.trim()) return "Email required";
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) return "Invalid email";
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let processedValue = value;

    if (name === "phone") {
      processedValue = value.replace(/\D/g, "").slice(0, 10);
    }

    setFormData((prev) => ({ ...prev, [name]: processedValue }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    let error = "";

    if (name === "name") error = validateName(value);
    if (name === "email") error = validateEmail(value);
    if (name === "phone") error = validatePhone(value);

    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async () => {
    const nameError = validateName(formData.name);
    const phoneError = validatePhone(formData.phone);
    const emailError = validateEmail(formData.email);

    if (nameError || phoneError || emailError) {
      setErrors({
        name: nameError,
        phone: phoneError,
        email: emailError,
      });
      showSnackbar("Please fix the errors", "error");
      return;
    }

    const payload = {
      name: formData.name.trim(),
      phone: formData.phone,
      email: formData.email,
      stream: formData.stream,
      leadType: "Bangalore Top PU University",
      leadFlag: "Paid",
    };

    setLoading(true);

    try {
      const res = await axios.post(
        "https://gmc.getmycollege.com/university/addExternalSourceLead",
        payload,
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.status >= 200 && res.status < 300) {
        showSnackbar("Enquiry submitted successfully", "success");
        setFormData({ name: "", email: "", phone: "", stream: "" });
      }
    } catch {
      showSnackbar("Submission failed. Try again later.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      id="admission"
      sx={{
        minHeight: "100vh",
        backgroundImage: `url(${admission})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        py: { xs: 8, md: 12 },
      }}
    >
      {/* Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          bgcolor: "rgba(0,0,0,0.65)",
        }}
      />

      <Container sx={{ position: "relative", zIndex: 2 }}>
        {/* FLEX ONLY ON DESKTOP */}
        <Box
          sx={{
            display: { xs: "block", md: "flex" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: 6,
          }}
        >
          {/* LEFT CONTENT */}
          <Box
            sx={{
              width: { xs: "100%", md: "50%" },
              color: "#fff",
              textAlign: { xs: "center", md: "left" },
              mb: { xs: 6, md: 0 },
            }}
          >
            <Typography
              variant="h3"
              sx={{ fontWeight: 800, mb: 3, lineHeight: 1.2 }}
            >
              Begin Your{" "}
              <Box component="span" sx={{ color: "#a78bfa" }}>
                Academic
              </Box>{" "}
              Excellence
            </Typography>

            <Typography sx={{ color: "#e2e8f0", lineHeight: 1.8 }}>
              Join one of Bengaluru’s leading institutions and take the first
              step towards a successful academic future.
            </Typography>
          </Box>

          {/* RIGHT FORM */}
          <Box
            sx={{
              width: { xs: "100%", md: "45%" },
              bgcolor: "#fff",
              p: 4,
              borderRadius: 3,
              boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
            }}
          >
            <Typography
              variant="h5"
              fontWeight={700}
              mb={3}
              textAlign="center"
              display="flex"
              alignItems="center"
              justifyContent="center"
              gap={1}
            >
                <img src={logo} alt="Logo" style={{ height: 45 }} />
              Admission Enquiry
            </Typography>

            <TextField
              fullWidth
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.name}
              helperText={errors.name}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.email}
              helperText={errors.email}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.phone}
              helperText={errors.phone}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PhoneIcon />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              select
              fullWidth
              label="Preferred Stream"
              name="stream"
              value={formData.stream}
              onChange={handleChange}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <MenuBookIcon />
                  </InputAdornment>
                ),
              }}
            >
              <MenuItem value="Science">Science</MenuItem>
              <MenuItem value="Commerce">Commerce</MenuItem>
              <MenuItem value="Arts">Arts</MenuItem>
            </TextField>

            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 3, py: 1.5 }}
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? <CircularProgress size={22} /> : "Submit Enquiry"}
            </Button>
          </Box>
        </Box>
      </Container>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Admission;
