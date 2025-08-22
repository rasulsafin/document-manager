import React from "react";
import { Outlet, useLocation } from "react-router";
import { ErrorBoundary } from "react-error-boundary";
import "./Layout.css";
import { Sidebar } from "../sidebar/Sidebar";
import { ErrorFallback } from "../ErrorFallback/ErrorFallback";

export const Layout = () => {
  const location = useLocation();
  const { pathname } = location;

  return (
    <main className="custom-container">
      {pathname !== "/login" ? <Sidebar /> : null}
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <Outlet />
      </ErrorBoundary>
    </main>
  );
};
