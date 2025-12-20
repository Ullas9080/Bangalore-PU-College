import { useState } from "react";
import {
  Dialog,
  Box,
  TextField,
  Button,
  Typography,
  Stack,
  IconButton,
  Fade,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import logo from "../assets/logo.webp";

const LoginPopup = ({ open, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone" && value !== "" && !/^\d+$/.test(value)) return;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please fill in all fields");
      return;
    }
    console.log("Application Submitted:", formData);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      TransitionComponent={Fade}
      PaperProps={{
        sx: {
          borderRadius: { xs: 2, sm: 4 },
          m: 2, 
          position: "relative",
          overflow: "visible",
        },
      }}
    >
      {/* Close Button */}
      <IconButton
        onClick={onClose}
        sx={{
          position: "absolute",
          right: 8,
          top: 8,
          color: "text.secondary",
        }}
      >
        <CloseIcon fontSize="small" />
      </IconButton>

      <Box sx={{ px: { xs: 3, sm: 4 }, py: { xs: 4, sm: 5 } }}>
        {/* Logo Container */}
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <img 
            src={logo} 
            alt="Logo" 
            style={{ 
                height: 50, 
                maxWidth: "100%", 
                objectFit: "contain" 
            }} 
          />
        </Box>

        {/* Title Section */}
        <Box sx={{ mb: 4, textAlign: "center" }}>
          <Typography
            variant="h5"
            fontWeight={800}
            sx={{ 
                color: "#1e293b", 
                fontSize: { xs: "1.25rem", sm: "1.5rem" },
                mb: 1 
            }}
          >
            Apply for Admission
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ px: { xs: 2, sm: 0 } }}
          >
            Leave your details and our counselor will contact you shortly.
          </Typography>
        </Box>

        {/* Form Section */}
        <Stack component="form" spacing={2.5}>
          <TextField
            label="Full Name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            placeholder="Enter your full name"
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
          />

          <TextField
            label="Phone Number"
            name="phone"
            required
            type="tel"
            inputProps={{ maxLength: 10 }}
            value={formData.phone}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            placeholder="10-digit mobile number"
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
          />

          <Button
            variant="contained"
            fullWidth
            onClick={handleSubmit}
            size="large"
            sx={{
              mt: 1,
              py: 1.5,
              borderRadius: 2,
              fontWeight: 700,
              fontSize: "1rem",
              textTransform: "none",
              background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
              boxShadow: "0 10px 15px -3px rgba(99, 102, 241, 0.3)",
              "&:hover": {
                background: "linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)",
                boxShadow: "0 20px 25px -5px rgba(99, 102, 241, 0.4)",
              },
            }}
          >
            Submit Application
          </Button>
        </Stack>
      </Box>
    </Dialog>
  );
};

export default LoginPopup;