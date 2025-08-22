import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Controls } from "../../../components/controls/Controls";
import { ProjectCard } from "./ProjectCard";
import { SearchAndSortProjectToolbar } from "./SearchAndSortProjectToolbar";

import {
  fetchArchivedProjects,
  selectArchivedProjects,
} from "../../../services/projectsSlice";

import { ReactComponent as CancelIcon } from "../../../assets/icons/cancel.svg";
import "../Projects.css";

export const ArchiveModal = ({ closeModal, sateMadal }) => {
  const title = "Архив";

  const dispatch = useDispatch();
  const archive = useSelector(selectArchivedProjects);

  useEffect(() => {
    dispatch(fetchArchivedProjects());
  }, []);

  return (
    <Controls.Modal
      styles={{
        width: "90%",
        height: "90%",
        overflow: "auto",
        bgcolor: "#f4f4f4",
      }}
      open={sateMadal}
      onClose={closeModal}
    >
      <div>
        <div className="archive-modal-header">
          <div className="archive-modal-title">{title}</div>
          <CancelIcon onClick={closeModal} className="archive-mdal-close-btn" />
        </div>
        <div className="input-search-containder">
          <SearchAndSortProjectToolbar isArchive />
        </div>
        <div className="archive-card-container">
          {archive?.map((project) => (
            <ProjectCard isArchive key={project.id} project={project} />
          ))}
        </div>
      </div>
    </Controls.Modal>
  );
};
