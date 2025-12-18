import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: "Inter, sans-serif",

    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  palette: {
    primary: {
      main: "#4f46e5",
    },
    secondary: {
      main: "#9333ea",
    },
    background: {
      default: "#ffffff",
    },
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: "10px 24px",
        },
        containedPrimary: {
          background:
            "linear-gradient(135deg, #4f46e5, #9333ea)",
          color: "#ffffff",
          boxShadow: "none",
          "&:hover": {
            background:
              "linear-gradient(135deg, #4338ca, #7e22ce)",
            boxShadow: "none",
          },
        },
      },
    },

    MuiBox: {
      variants: [
        {
          props: { variant: "sectionHeader" },
          style: {
            padding: "48px 24px",
            marginBottom: "64px",
            textAlign: "center",
            borderRadius: "16px",
            background:
              "linear-gradient(135deg, #eef2ff, #f5f3ff)",
          },
        },
      ],
    },
  },
});

export default theme;
