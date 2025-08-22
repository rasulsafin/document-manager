import React from "react";
import { ReactComponent as ProjectIcon } from "../../assets/icons/projects.svg";
import { ReactComponent as UserIcon } from "../../assets/icons/users.svg";
import { ReactComponent as RecordIcon } from "../../assets/icons/records.svg";
import { ReactComponent as ModelIcon } from "../../assets/icons/models.svg";
import { ReactComponent as TemplateIcon } from "../../assets/icons/templates.svg";

export const SidebarData = [
  {
    id: 1,
    title: "Projects",
    path: "/projects",
    innerPath: "/",
    icon: <ProjectIcon className="icon" />,
    iconActive: <ProjectIcon className="icon active" />,
    guard: false,
  },
  {
    id: 3,
    title: "Records",
    path: "/records",
    icon: <RecordIcon className="icon" />,
    iconActive: <RecordIcon className="icon active" />,
    guard: true,
  },
  {
    id: 4,
    title: "Models",
    path: "/models",
    icon: <ModelIcon className="icon" />,
    iconActive: <ModelIcon className="icon active" />,
    guard: true,
  },
  {
    id: 5,
    title: "Users",
    path: "/users",
    innerPath: "/roles",
    icon: <UserIcon className="icon" />,
    iconActive: <UserIcon className="icon active" />,
    guard: true,
  },
  {
    id: 7,
    title: "Templates",
    path: "/templates",
    icon: <TemplateIcon className="icon" />,
    iconActive: <TemplateIcon className="icon active" />,
    guard: true,
  },
];
