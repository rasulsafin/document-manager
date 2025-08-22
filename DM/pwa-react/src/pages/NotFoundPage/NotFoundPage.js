import React from "react";
import {Box} from "@mui/material";
import {useNavigate} from "react-router";
import {Controls} from "../../components/controls/Controls";

export const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <Box
        display="flex"
        justifyContent="center"
        flexDirection="column"
        alignItems="center"
        minHeight="100vh"
    >
      <h1>404 Page not found</h1>
      <Controls.Button type="button" onClick={() => navigate(-1)}>Go back</Controls.Button>
    </Box>
  );
};
