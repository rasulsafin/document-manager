import React, { useEffect, useState } from "react";
import { IconButton } from "@mui/material";
// @ts-ignore
import { ReactComponent as TaskIcon } from "../../../assets/icons/task.svg";
// @ts-ignore
import { ReactComponent as ModelIcon } from "../../../assets/icons/models.svg";
// @ts-ignore
import { ReactComponent as LayerIcon } from "../../../assets/icons/layers.svg";
import "../style.css";

interface IPopover {
  // eslint-disable-next-line no-unused-vars
  handleClick: (actionType: "Models" | "Objects") => void;
}

const Popover = ({ handleClick }: IPopover) => {
  const [showElement, setShowElement] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowElement(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleToShowAppbar = () => {
    setShowElement(true);
  };

  const handleToCloseAppbar = () => {
    const timer = setTimeout(() => {
      setShowElement(false);
    }, 3000);
    return () => clearTimeout(timer);
  };

  const styleIconButton = {
    ml: 1,
    "&.MuiButtonBase-root:hover": {
      background: "transparent",
    },
  };

  return (
    <div
      className="container-for-appbar"
      onMouseEnter={() => handleToShowAppbar()}
      onMouseLeave={() => handleToCloseAppbar()}
    >
      {showElement && (
        <div className="appbar-for-models">
          <IconButton sx={styleIconButton} onClick={() => {}}>
            <TaskIcon className="icon-appbar" />
          </IconButton>
          <IconButton
            sx={styleIconButton}
            onClick={() => {
              handleClick("Models");
            }}
          >
            <ModelIcon className="icon-appbar" />
          </IconButton>
          <IconButton
            sx={styleIconButton}
            onClick={() => {
              handleClick("Objects");
            }}
          >
            <LayerIcon className="icon-appbar" />
          </IconButton>
        </div>
      )}
    </div>
  );
};

export default Popover;
