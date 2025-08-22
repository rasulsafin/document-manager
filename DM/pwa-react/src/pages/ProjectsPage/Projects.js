import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./Projects.css";
import { fetchProjects, selectAllProjects } from "../../services/projectsSlice";
import { fetchUsers, selectAllUsers } from "../../services/usersSlice";
import { ProjectCard } from "./components/ProjectCard";
import { SearchAndSortProjectToolbar } from "./components/SearchAndSortProjectToolbar";
import { useModal } from "../../hooks/useModal";

import { ArchiveModal } from "./components/ArchiveModal";
import { ProjectCreateModal } from "./components/ProjectCreateModal";

import { ReactComponent as PlusIcon } from "../../assets/icons/plus.svg";
import { ReactComponent as DocIcon } from "../../assets/icons/docs.svg";

import "../../components/layout/Layout.css";

export function Projects() {
  const [openModal, toggleModal] = useModal();
  const [openArchiveModal, setOpenArchiveModal] = useModal();

  const dispatch = useDispatch();
  const projects = useSelector(selectAllProjects);
  const users = useSelector(selectAllUsers);

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchUsers());
  }, []);

  return (
    <div className="component-container">
      <div className="header-toolbar">
        <div className="header-title">Проекты</div>
        <SearchAndSortProjectToolbar />
      </div>
      <div className="card-container">
        <div className="new-project-card">
          <button
            type="button"
            className="btn-add-project"
            onClick={toggleModal}
          >
            <PlusIcon />
          </button>
          <span className="label-add-project">Добавить проект</span>
        </div>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      {openModal && (
        <ProjectCreateModal
          toggleModal={toggleModal}
          projects={projects}
          users={users}
        />
      )}
      <div className="archove-btn-container">
        <button
          className="archove-btn"
          title="Архив"
          type="button"
          onClick={setOpenArchiveModal}
        >
          <DocIcon />
        </button>
      </div>
      {openArchiveModal && (
        <ArchiveModal
          closeModal={setOpenArchiveModal}
          sateMadal={openArchiveModal}
          projects={projects}
        />
      )}
    </div>
  );
}
