import { createTheme, responsiveFontSizes } from "@mui/material/styles";

let theme = createTheme({
  typography: {
    fontFamily: "'Inter', sans-serif",
    htmlFontSize: 16,
    h1: { fontWeight: 800, letterSpacing: "-0.02em" },
    h2: { fontWeight: 700, letterSpacing: "-0.01em" },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 600 },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  palette: {
    primary: {
      main: "#4f46e5",
      dark: "#4338ca",
      light: "#818cf8",
    },
    secondary: {
      main: "#9333ea",
    },
    slate: {
      main: "#0f172a",
      light: "#64748b",
    },
    background: {
      default: "#ffffff",
      paper: "#f8faff",
    },
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          overflowX: "hidden",
          scrollBehavior: "smooth",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "8px 20px",
          transition: "all 0.2s ease-in-out",
        },
        containedPrimary: {
          background: "linear-gradient(135deg,#7c3aed,#5b21b6)",
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
          "&:hover": {
            background: "linear-gradient(135deg,#6d28d9,#4c1d95)",
            transform: "translateY(-1px)",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
          },
        },
      },
    },
    MuiContainer: {
      defaultProps: {
        maxWidth: "lg",
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 10,
          },
        },
      },
    },
  },
});


theme = responsiveFontSizes(theme);

export default theme;