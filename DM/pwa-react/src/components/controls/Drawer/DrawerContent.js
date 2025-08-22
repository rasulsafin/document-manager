import React from "react";
import { Box, IconButton, Typography } from "@mui/material";
// eslint-disable-next-line import/no-cycle
import { Controls } from "../Controls";
import { ReactComponent as CancelIcon } from "../../../assets/icons/cancel.svg";

export const DrawerContent = ({
  children,
  title,
  onClose,
  cancelButtonProps,
  confirmButtonProps,
  isWithActions,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        padding: "24px",
          height: '100%'
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
        }}
      >
        <Typography variant="h5">{title}</Typography>
        <IconButton onClick={onClose}>
          <CancelIcon />
        </IconButton>
      </div>
      <Box sx={{ height: "80%", overflow: "auto", py: 2 }}>{children}</Box>
      {isWithActions && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            py: 2,
            marginTop: "auto",
          }}
        >
          <Controls.Button
            className="ml-0"
            color="primary"
            variant="contained"
            type="submit"
            {...confirmButtonProps}
          >
            {confirmButtonProps?.children || "Применить"}
          </Controls.Button>
          <Controls.Button
            color="primary"
            variant="outlined"
            {...cancelButtonProps}
          >
            {cancelButtonProps?.children || "Отмена"}
          </Controls.Button>
        </Box>
      )}
    </Box>
  );
};
