import React from "react";
import { Dialog, IconButton } from "@mui/material";
import { Controls } from "../../../components/controls/Controls";
import { ReactComponent as CancelIcon } from "../../../assets/icons/cancel.svg";
import { reduceTitle } from "../../../utils/reduceTitle";

const dialogContentStyle = {
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-evenly",
  height: "58px",
  fontSize: "16px",
  fontFamily: "Myriad Pro",
  marginLeft: "20px",
  marginRight: "20px",
  letterSpacing: "0.02rem",
};

export const ProjectDeleteDialog = ({
  project,
  handleDeleteProject,
  open,
  close,
  isArchive,
}) => {
  const dialogText = `Вы действительно хотите перенести проект ${reduceTitle(project.title)} в архив?`;
  const dialogRestoreText = `Вы действительно хотите восстановить проект ${reduceTitle(project.title)}?`;

  const handleConfirmDelete = () => {
    handleDeleteProject();
    close();
  };

  return (
    <Dialog
      PaperProps={{
        sx: {
          borderRadius: "10px",
          minWidth: "35vw",
          height: "58px",
          position: "fixed",
          bottom: "16px",
          left: "30vw",
        },
      }}
      open={open}
      onClose={close}
      hideBackdrop
    >
      <div style={dialogContentStyle}>
        {isArchive ? dialogRestoreText : dialogText}
        <Controls.Button
          onClick={handleConfirmDelete}
          variant="outlined"
          autoFocus
        >
          Да
        </Controls.Button>
        <Controls.Button onClick={close} variant="outlined">
          Нет
        </Controls.Button>
        <IconButton onClick={close}>
          <CancelIcon />
        </IconButton>
      </div>
    </Dialog>
  );
};
