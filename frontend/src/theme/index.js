import { createTheme } from "@mui/material/styles";
export const theme = createTheme({
  palette: {
    primary: { main: "#007877", dark: "#005c60", contrastText: "#fff" },
    secondary: { main: "#152d3d" },
    text: { primary: "#152c3d", secondary: "#536779" },
    background: { default: "#f3f6f8" },
  },
  typography: {
    fontFamily: '"Inter Variable", sans-serif',
    button: { textTransform: "none", fontWeight: 600 },
    h1: {
      fontSize: 30,
      fontWeight: 600,
      lineHeight: 1.2,
      letterSpacing: "-0.02em",
      "@media(max-width:800px)": { fontSize: 26 },
    },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          minWidth: 44,
          minHeight: 44,
          padding: "0 12px",
          gap: 10,
          "&.Mui-focusVisible": {
            outline: "3px solid #199fbe",
            outlineOffset: 3,
          },
        },
        text: {
          fontSize: "inherit",
          "&:hover": { backgroundColor: "#e7f6f5" },
        },
        contained: { minHeight: 50, fontSize: 16 },
      },
    },
  },
});
