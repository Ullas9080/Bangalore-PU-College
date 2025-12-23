import { createTheme, responsiveFontSizes } from "@mui/material/styles";

let theme = createTheme({
  typography: {
    fontFamily: "'Inter', sans-serif",
    htmlFontSize: 16,
    h1: { 
      fontWeight: 900, 
      letterSpacing: "-0.02em" 
    },
    h2: { 
      fontWeight: 800, 
      letterSpacing: "-0.01em" 
    },
    h3: { 
      fontWeight: 700 
    },
    h4: { 
      fontWeight: 600 
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
    overline: {
      fontWeight: 700,
      letterSpacing: "2px",
    },
  },

  palette: {
    primary: {
      main: "#7c3aed",       
      dark: "#6d28d9",
      light: "#a78bfa",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#581c87",       
    },
    text: {
      primary: "#0f172a",     
      secondary: "#4b5563",  
    },
    background: {
      default: "#ffffff",   
      paper: "#f8f7ff",      
    },
    grey: {
      100: "#f3f4f6",
      200: "#e5e7eb",
      300: "#d1d5db",
      500: "#6b7280",
      700: "#374151",
    },
  },

  shape: {
    borderRadius: 16,       
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#ffffff",
          overflowX: "hidden",
          scrollBehavior: "smooth",
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: "12px 28px",
          fontSize: "1rem",
          transition: "all 0.3s ease",
        },
        containedPrimary: {
          background: "linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)",
          boxShadow: "0 8px 15px rgba(124, 58, 237, 0.25)",
          "&:hover": {
            background: "linear-gradient(135deg, #6d28d9 0%, #4c1d95 100%)",
            transform: "translateY(-2px)",
            boxShadow: "0 12px 25px rgba(124, 58, 237, 0.35)",
          },
        },
        outlinedPrimary: {
          borderColor: "#7c3aed",
          color: "#7c3aed",
          "&:hover": {
            borderColor: "#581c87",
            color: "#581c87",
            backgroundColor: "rgba(124, 58, 237, 0.08)",
          },
        },
      },
    },
    MuiContainer: {
      defaultProps: {
        maxWidth: "lg",
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
          transition: "all 0.4s ease",
          "&:hover": {
            transform: "translateY(-8px)",
            boxShadow: "0 20px 40px rgba(124, 58, 237, 0.15)",
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 12,
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: 20,
        },
      },
    },
  },
});

theme = responsiveFontSizes(theme, {
  breakpoints: ["xs", "sm", "md", "lg"],
  factor: 4,
});

export default theme;