import React, { useCallback, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IconButton } from "@mui/material";
import { ReactComponent as MoreIcon } from "../../../assets/icons/more.svg";
import { Controls } from "../../../components/controls/Controls";
import {
  deleteProject,
  restoreProject,
  selectCurrentProject,
  setCurrentProject,
} from "../../../services/projectsSlice";
import { ProjectDeleteDialog } from "./ProjectDeleteDialog";
import { MenuProjectCard } from "./MenuProjectCard";
import { formatDate } from "../../../utils/formatDate";
import { ProjectUpdateModal } from "./ProjectUpdateModal";

import "./ProjectCard.css";
import TextPopopev from "../../../components/controls/TextPopopev";

export const ProjectCard = ({ project, isArchive }) => {
  const dispatch = useDispatch();
  const currentProject = useSelector(selectCurrentProject);
  const [anchorEl, setAnchorEl] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const projectId = useMemo(() => project.id, [project.id]);
  const isActiveButton = useMemo(
    () => projectId === currentProject && !isArchive,
    [projectId, currentProject],
  );
  const titleUsersInProject = useMemo(
    () => `Участников ${project.users === null ? 0 : project.users.length}`,
    [project.users],
  );
  const projectTitleButton = useMemo(
    () => (isActiveButton ? "Выбран" : "Выбрать"),
    [isActiveButton],
  );

  const projectArchiveTitleBtn = "Востановить из архива";

  const handleOpenModal = useCallback(() => {
    setAnchorEl(null);
    setOpenModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setOpenModal(false);
  }, []);

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleOpenDialog = useCallback(() => {
    setAnchorEl(null);
    setOpenDialog(true);
  }, [projectId]); //eslint-disable-line

  const handleMenuOpen = useCallback((event) => {
    setAnchorEl(event.currentTarget);
  }, []);

  const handleMenuClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  const handleDeleteProject = () => {
    dispatch(deleteProject(projectId));
    setOpenDialog(false);
  };

  const handleSelectedProject = useCallback(() => {
    dispatch(setCurrentProject(projectId));
  }, [dispatch, projectId]);

  const handleRestoreProject = () => {
    dispatch(restoreProject(projectId));
  };

  return (
    <div className="project-card">
      <div className="project-title-container">
     <TextPopopev sx={{fontSize: '24px', fontWeight: '600'}} label={project.title}/>
        <div>
          <div>
            <IconButton onClick={handleMenuOpen}>
              <MoreIcon/>
            </IconButton>
          </div>
          <MenuProjectCard
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              handleOpenModal={handleOpenModal}
              onClose={handleMenuClose}
              handleOpenDialog={handleOpenDialog}
              isArchive={isArchive}
          />
          <ProjectDeleteDialog
              isArchive={isArchive}
              open={openDialog}
              close={handleCloseDialog}
              project={project}
              handleDeleteProject={
                isArchive ? handleRestoreProject : handleDeleteProject
              }
          />
        </div>
      </div>
      <ProjectUpdateModal
          isArchive={isArchive}
          project={project}
        open={openModal}
        onClose={handleCloseModal}
      />
      <span className="project-date">{formatDate(project.createdAt)}</span>
      <div className="users-in-project">
        <span className="quantity-users-text">{titleUsersInProject}</span>
      </div>
      <div className="btn-holder">
        <Controls.Button
          className="m-0"
          style={{
            width: "340px",
            height: "43px",
            backgroundColor: isActiveButton ? "#B3B3B3" : "#2D2926",
            color: "#FFF",
            border: "none",
          }}
          onClick={
            isArchive ? () => setOpenDialog(true) : handleSelectedProject
          }
        >
          {isArchive ? projectArchiveTitleBtn : projectTitleButton}
        </Controls.Button>
      </div>
    </div>
  );
};
