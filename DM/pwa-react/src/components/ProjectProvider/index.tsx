import React from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import { useSelector } from "react-redux";
import { selectCurrentProject } from "../../services/projectsSlice";

const Index = () => {
  const location = useLocation();
  const currentProject = useSelector(selectCurrentProject);

  return currentProject ? (
    <Outlet />
  ) : (
    <Navigate to="/" state={{ from: location }} replace />
  );
};

export default Index;
