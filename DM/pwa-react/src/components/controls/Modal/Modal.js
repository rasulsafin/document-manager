import React from "react";
import { Box, Modal as MuiModal } from "@mui/material";

const style = {
  position: "absolute",
  width: "50%",
  height: "80%",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  // width: 400,
  bgcolor: "#fff",
  border: "none",
  borderRadius: 3,
  boxShadow: 24,
  pt: 4,
  px: 3,
  pb: 3,
};

export const Modal = (props) => {
  const { open, onClose, children, styles, zIndex = "1000" } = props;

  return (
    <div>
      <MuiModal open={open} onClose={onClose} sx={{zIndex}}>
        <Box sx={{ ...style, ...styles }}>{children}</Box>
      </MuiModal>
    </div>
  );
};
