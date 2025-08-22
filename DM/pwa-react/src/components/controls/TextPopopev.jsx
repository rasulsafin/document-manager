import React from "react";
import Typography from "@mui/material/Typography";
import { Popover } from "@mui/material";

const TextPopopev = ({ label, sx}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handlePopoverOpen = (event) => {
    if (label.length > 20) setAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  return (
    <>
      <Typography
          aria-owns={open ? "mouse-over-popover" : undefined}
        aria-haspopup="true"
        onMouseEnter={handlePopoverOpen}
        onMouseLeave={handlePopoverClose}
        sx={{
          wordBreak: "break-word",
          whiteSpace: "nowrap" /* Текст не переносится */,
          overflow: "hidden" /* Обрезаем всё за пределами блока */,
          textOverflow: "ellipsis",
          ...sx,
        }}
      >
        {label}
      </Typography>
      <Popover
        id="mouse-over-popover"
        sx={{
          pointerEvents: "none",
        }}
        open={open}
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        onClose={handlePopoverClose}
        disableRestoreFocus
      >
        <Typography sx={{ p: 1  }}>{label}</Typography>
      </Popover>
    </>
  );
};

export default TextPopopev;
