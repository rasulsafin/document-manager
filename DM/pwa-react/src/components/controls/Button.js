import React from "react";
import { Button as MuiButton } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";

const { palette } = createTheme();
const { augmentColor } = palette;
const createColor = (mainColor) => augmentColor({ color: { main: mainColor } });
const theme = createTheme({
  palette: {
    primary: createColor("#2D2926"),
    secondary: createColor("#FFF"),
  },
  typography: {
    button: {
      textTransform: "none",
    },
  },
});

export function Button({
  children,
  className = "m-3",
  color = "primary",
  size = "small",
  variant = "text",
  ...other
}) {
  return (
    <ThemeProvider theme={theme}>
      <MuiButton
        className={className}
        variant={variant}
        size={size}
        color={color}
        {...other}
      >
        {children}
      </MuiButton>
    </ThemeProvider>
  );
}
