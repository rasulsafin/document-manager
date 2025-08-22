import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { Tooltip } from "@mui/material";
import { useSelector } from "react-redux";
import { useLocation } from "react-router";
import clsx from "clsx";
import { SidebarData } from "./SidebarData";
import { Controls } from "../controls/Controls";
import { useAuth } from "../../hooks/useAuth";
import { selectCurrentProject } from "../../services/projectsSlice";
import "./Sidebar.css";

export function Sidebar() {
  const location = useLocation();
  const { pathname } = location;
  const { fullName } = useAuth();
  const currentProject = useSelector(selectCurrentProject);

  const sidebarItems = useMemo(() => {
    return SidebarData.map((item) => {
      const isActive = pathname === item.path || pathname === item.innerPath;
      const isDisabled = item.guard && !currentProject;

      const handleClick = (event) => {
        if (isDisabled) {
          event.preventDefault();
        }
      };

      return (
        <Tooltip
          key={item.title}
          title={isDisabled ? "Выбирите проект" : item.title}
          placement="right"
        >
          <Link
            className={clsx("sideItem", {
              active: isActive,
              disabled: isDisabled,
            })}
            to={item.path}
            onClick={handleClick}
          >
            {isActive ? item.iconActive : item.icon}
          </Link>
        </Tooltip>
      );
    });
  }, [SidebarData, pathname, currentProject]);

  return (
    <div className="sidenav">
      <div className="box-items">{sidebarItems}</div>
      <Link
        className={`sideAvatar ${pathname === "/profile" ? "active" : ""}`}
        to="/profile"
      >
        <Controls.Avatar fullName={fullName} />
      </Link>
    </div>
  );
}
