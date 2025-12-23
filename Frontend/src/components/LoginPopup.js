import {
  Dialog,
  Card,
  CardContent,
  TextField,
  Typography,
  Button,
  Box,
  Snackbar,
  Alert,
  CircularProgress,
  useMediaQuery,
  Fade,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import SendIcon from "@mui/icons-material/Send";
import axios from "axios";
import { useState } from "react";
import logo from "../assets/MainLogo.png";

const LoginPopup = ({ isOpen, onClose }) => {
  const theme = useTheme();
  const mobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const validateName = (value) => {
    if (!value.trim()) return setNameError("Name required"), false;
    if (!/^[A-Za-z\s]+$/.test(value)) return setNameError("Only letters allowed"), false;
    if (value.trim().length < 3) return setNameError("Too short"), false;
    setNameError("");
    return true;
  };

  const validatePhone = (value) => {
    if (!value) return setPhoneError("Phone required"), false;
    if (!/^\d{10}$/.test(value)) return setPhoneError("10 digits only"), false;
    if (!/^[6-9]/.test(value)) return setPhoneError("Must start with 6-9"), false;
    setPhoneError("");
    return true;
  };

  const handleNameChange = (e) => {
    const val = e.target.value;
    setName(val);
    validateName(val);
  };

  const handlePhoneChange = (e) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(val);
    validatePhone(val);
  };

  const handleSubmit = async () => {
    if (submitted) return;
    if (!validateName(name) || !validatePhone(phone)) {
      showSnackbar("Please fix errors", "error");
      return;
    }

    setLoading(true);
    setSubmitted(true);

    try {
      await axios.post(
        "https://gmc.getmycollege.com/university/addExternalSourceLead",
        {
          name: name.trim(),
          phone,
          leadType: "Bangalore Top PU University",
          leadFlag: "Paid",
        },
        { headers: { "Content-Type": "application/json" } }
      );

      localStorage.setItem("isLogin", "true");

      showSnackbar("Thank you! We'll call you soon.", "success");

      setName("");
      setPhone("");

      setTimeout(() => {
        onClose();
        setSubmitted(false);
      }, 2500);
    } catch (error) {
      showSnackbar(
        error.response?.data?.message || "Failed. Try again.",
        "error"
      );
      setSubmitted(false);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (
      e.key === "Enter" &&
      !loading &&
      !submitted &&
      !nameError &&
      !phoneError &&
      name &&
      phone
    ) {
      handleSubmit();
    }
  };

  return (
    <>
      <Dialog
        open={isOpen}
        onClose={() => {}}
        fullScreen={mobile}
        TransitionComponent={Fade}
        scroll="paper"
        sx={{
          "& .MuiDialog-container": {
            alignItems: "center",
            justifyContent: "center",
          },
          "& .MuiDialog-paper": {
            margin: 0,
            width: "100%",
            maxWidth: 380,
            height: "auto",
            maxHeight: "95vh",
            borderRadius: mobile ? 0 : 3,
            overflow: "hidden",
            boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
          },
        }}
      >
        <Card sx={{ height: "100%", borderRadius: mobile ? 0 : 3, overflow: "hidden" }}>
          <CardContent
            sx={{
              p: { xs: 3.5, sm: 4.5 },
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            {/* Flexible Header */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: mobile ? "column" : "row",
                gap: 2,
                mb: 3,
                textAlign: { xs: "center", sm: "left" },
              }}
            >
              <Box
                component="img"
                src={logo}
                alt="Logo"
                sx={{ height: 60, width: "auto", objectFit: "contain" }}
              />
              <Box>
                <Typography variant="h5" fontWeight={700} color="#1e293b">
                  Admission Enquiry
                </Typography>
                <Typography variant="body2" color="#64748b" mt={0.5}>
                  Quick callback request
                </Typography>
              </Box>
            </Box>

            {/* Form Fields */}
            <TextField
              label="Full Name"
              fullWidth
              size="medium"
              value={name}
              onChange={handleNameChange}
              onKeyPress={handleKeyPress}
              error={!!nameError}
              helperText={nameError}
              disabled={loading || submitted}
              sx={{ mb: 2.5, "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
            />

            <TextField
              label="Phone Number"
              fullWidth
              size="medium"
              value={phone}
              onChange={handlePhoneChange}
              onKeyPress={handleKeyPress}
              error={!!phoneError}
              helperText={phoneError || "10-digit mobile number"}
              placeholder="9876543210"
              disabled={loading || submitted}
              sx={{ mb: 3.5, "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
            />

            {/* Submit Button */}
            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleSubmit}
              disabled={
                loading ||
                submitted ||
                !!nameError ||
                !!phoneError ||
                !name.trim() ||
                !phone
              }
              sx={{
                py: 1.6,
                borderRadius: 2.5,
                textTransform: "none",
                fontWeight: 600,
                fontSize: "1.05rem",
                bgcolor: "#2563eb",
                "&:hover": { bgcolor: "#1d4ed8" },
                boxShadow: "0 6px 16px rgba(37,99,235,0.3)",
              }}
              startIcon={!loading && !submitted && <SendIcon />}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : submitted ? (
                "Submitted ✓"
              ) : (
                "Get Callback"
              )}
            </Button>

            {/* Footer */}
            <Typography
              variant="caption"
              color="#94a3b8"
              display="block"
              textAlign="center"
              mt={3}
            >
              Your details are safe and secure.
            </Typography>
          </CardContent>
        </Card>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snackbar.severity}
          variant="filled"
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          sx={{ borderRadius: 2, minWidth: 280 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default LoginPopup;