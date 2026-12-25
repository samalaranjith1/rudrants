import { createTheme } from "@mui/material/styles";

// MUI theme wired to the existing CSS design tokens so the look is unchanged.
export const theme = createTheme({
  cssVariables: false,
  palette: {
    primary: { main: "#030213", contrastText: "#ffffff" },
    secondary: { main: "#ececf0", contrastText: "#030213" },
    error: { main: "#d4183d" },
    background: { default: "#ffffff", paper: "#ffffff" },
    text: { primary: "#0a0a0a", secondary: "#717182" },
  },
  shape: { borderRadius: 10 },
  typography: { fontFamily: "inherit", button: { textTransform: "none" } },
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true, disableTouchRipple: true } },
    MuiDialog: {
      styleOverrides: {
        paper: { backgroundImage: "none", boxShadow: "none", margin: 16, maxWidth: "none", maxHeight: "calc(100% - 2rem)" },
      },
    },
  },
});
